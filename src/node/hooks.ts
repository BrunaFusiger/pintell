import { execFileSync } from 'node:child_process'
import { appendFileSync, existsSync, mkdirSync, readFileSync } from 'node:fs'
import { dirname, relative, resolve, sep } from 'node:path'
import process from 'node:process'
import { DATA_DIR } from '../shared/constants'
import { ensureBridge, notifyBridge } from './ensure-bridge'
import { projectDataDir } from './paths'
import { findClaudePid, listSessions, readSession, removeSession, startedWithChannel, writeSession } from './registry'
import { deleteSessionData, listSessionFolders, parkDrafts, readComments, readSettings } from './store'
import { getToken } from './token'

interface HookInput {
  session_id: string
  cwd: string
  hook_event_name?: string
  source?: string
  reason?: string
  prompt?: string
  session_title?: string
}

async function readInput(): Promise<HookInput> {
  let raw = ''
  for await (const chunk of process.stdin)
    raw += chunk
  return JSON.parse(raw || '{}')
}

function ignoreDataDir(cwd: string) {
  try {
    const git = (args: string[]) => execFileSync('git', args, { cwd, encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] }).trim()
    try {
      git(['check-ignore', '-q', `${DATA_DIR}/probe`])
      return
    }
    catch {}
    const exclude = resolve(cwd, git(['rev-parse', '--git-path', 'info/exclude']))
    const root = git(['rev-parse', '--show-toplevel'])
    const entry = `/${relative(root, resolve(cwd, DATA_DIR)).split(sep).join('/')}/`
    mkdirSync(dirname(exclude), { recursive: true })
    const current = existsSync(exclude) ? readFileSync(exclude, 'utf8') : ''
    if (!current.split('\n').includes(entry))
      appendFileSync(exclude, `${current && !current.endsWith('\n') ? '\n' : ''}${entry}\n`)
  }
  catch {}
}

async function sweepOrphans(cwd: string) {
  const settings = await readSettings(cwd)
  const alive = new Set((await listSessions()).map(session => session.id))
  for (const folder of await listSessionFolders(cwd)) {
    if (alive.has(folder))
      continue
    await parkDrafts(cwd, folder)
    if (settings.deleteOnSessionEnd)
      await deleteSessionData(cwd, folder)
  }
}

function isHumanPrompt(text: string) {
  return !/^(?:<|\[|Pintell:|Another Claude session)/i.test(text)
}

function titleFrom(input: HookInput, current: string | null) {
  if (input.session_title)
    return input.session_title
  if (current && isHumanPrompt(current))
    return current
  const prompt = input.prompt?.replace(/\s+/g, ' ').trim()
  return prompt && isHumanPrompt(prompt) ? prompt.slice(0, 60) : null
}

/**
 * Runs one of the Claude Code hooks the Pintell plugin registers.
 */
export async function runHook(name: string, cliPath: string) {
  const input = await readInput()
  if (!input.session_id)
    return
  const cwd = input.cwd || process.cwd()
  const now = new Date().toISOString()

  if (name === 'session-start') {
    const previous = await readSession(input.session_id)
    const pid = findClaudePid()
    await writeSession({
      id: input.session_id,
      pid,
      channel: startedWithChannel(pid),
      cwd,
      title: titleFrom(input, previous?.title ?? null),
      startedAt: previous?.startedAt ?? now,
      lastActive: now,
      socket: process.env.CLAUDE_CODE_MESSAGING_SOCKET ?? null,
      socketToken: process.env.CLAUDE_CODE_MESSAGING_TOKEN ?? null,
    })
    if (existsSync(cwd)) {
      ignoreDataDir(cwd)
      await sweepOrphans(cwd)
    }
    await ensureBridge(cliPath)
    await notifyBridge(getToken())
    return
  }

  if (name === 'prompt') {
    const record = await readSession(input.session_id)
    if (record) {
      record.lastActive = now
      record.title = titleFrom(input, record.title)
      record.socket = process.env.CLAUDE_CODE_MESSAGING_SOCKET ?? record.socket
      record.socketToken = process.env.CLAUDE_CODE_MESSAGING_TOKEN ?? record.socketToken
      await writeSession(record)
    }
    const waiting = (await readComments(record?.cwd ?? cwd, input.session_id)).filter(comment => comment.status === 'sent')
    if (waiting.length) {
      process.stdout.write(JSON.stringify({
        hookSpecificOutput: {
          hookEventName: 'UserPromptSubmit',
          additionalContext: `Pintell: ${waiting.length} new comment(s) from the browser are waiting. Call pintell_get_comments to read them.`,
        },
      }))
    }
    return
  }

  if (name === 'session-end') {
    const record = await readSession(input.session_id)
    const projectDir = record?.cwd ?? cwd
    if (existsSync(projectDir) && existsSync(projectDataDir(projectDir))) {
      const settings = await readSettings(projectDir)
      await parkDrafts(projectDir, input.session_id)
      if (settings.deleteOnSessionEnd)
        await deleteSessionData(projectDir, input.session_id)
    }
    await removeSession(input.session_id)
    await notifyBridge(getToken())
  }
}
