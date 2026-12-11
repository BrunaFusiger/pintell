import { afterAll, expect, test } from 'bun:test'
import { spawn, spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'

const CLI = join(import.meta.dir, '..', 'claude-plugin', 'dist', 'pintell.mjs')
const PORT = 47930
const home = mkdtempSync(join(tmpdir(), 'pintell-ms-home-'))
const project = mkdtempSync(join(tmpdir(), 'pintell-ms-project-'))
const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAAABJRU5ErkJggg=='
const a = spawn('sleep', ['120'], { stdio: 'ignore' })
const b = spawn('sleep', ['120'], { stdio: 'ignore' })
const { CLAUDE_CODE_MESSAGING_SOCKET, CLAUDE_CODE_MESSAGING_TOKEN, ...clean } = process.env
const env = (pid: number) => ({ ...clean, PINTELL_HOME: home, PINTELL_PORT: String(PORT), CLAUDE_PID: String(pid) }) as Record<string, string>
const hook = (name: string, input: object, pid: number) => spawnSync('node', [CLI, 'hook', name], { input: JSON.stringify(input), env: env(pid) })
const element = { selector: 'body', xpath: '/html[1]/body[1]', tag: 'body', text: '', html: '', components: [], source: null, rect: { x: 0, y: 0, width: 1, height: 1 }, offsetX: 0, offsetY: 0 }
const comment = (text: string) => ({ url: 'x', path: '/', pageTitle: '', viewport: { width: 1, height: 1, dpr: 1 }, colorScheme: 'light', element, text })

afterAll(() => {
  spawnSync('sh', ['-c', `lsof -ti tcp:${PORT} -sTCP:LISTEN | xargs kill 2>/dev/null`])
  a.kill(); b.kill()
  rmSync(home, { recursive: true, force: true }); rmSync(project, { recursive: true, force: true })
})

test('a draft moved to another session survives adding another comment and sending', async () => {
  hook('session-start', { session_id: 'sa', cwd: project }, a.pid!)
  hook('session-start', { session_id: 'sb', cwd: project }, b.pid!)
  const token = readFileSync(join(home, 'token'), 'utf8').trim()
  const ws = new WebSocket(`ws://127.0.0.1:${PORT}/ws?token=${token}`, { headers: { origin: 'http://localhost:3000' } } as any)
  const inbox: any[] = []
  ws.onmessage = e => inbox.push(JSON.parse(String(e.data)))
  await new Promise(r => (ws.onopen = r))
  const send = (m: object) => ws.send(JSON.stringify(m))
  const until = async (fn: (m: any) => boolean) => { for (let i = 0; i < 100; i++) { const hit = inbox.find(fn); if (hit) return hit; await new Promise(r => setTimeout(r, 30)) } throw new Error('timeout') }
  send({ type: 'hello', role: 'browser' })
  await until(m => m.type === 'sessions' && m.sessions.length === 2)
  send({ type: 'subscribe', sessionId: 'sb' })
  send({ type: 'add', sessionId: 'sb', comment: comment('junk draft'), shots: { element: PNG } })
  await until(m => m.type === 'comments' && m.sessionId === 'sb' && m.comments.length === 1)
  send({ type: 'move', from: 'sb', to: 'sa' })
  send({ type: 'subscribe', sessionId: 'sa' })
  send({ type: 'add', sessionId: 'sa', comment: comment('live test'), shots: { element: PNG } })
  await until(m => m.type === 'comments' && m.sessionId === 'sa' && m.comments.length === 2)
  inbox.length = 0
  const before = JSON.parse(readFileSync(join(project, '.pintell', 'sa', 'comments.json'), 'utf8'))
  const edited = before.find((c: any) => c.text === 'live test')
  send({ type: 'update', sessionId: 'sa', id: edited.id, text: '  live edited ' })
  await until(m => m.type === 'comments' && m.comments.some((c: any) => c.id === edited.id && c.text === 'live edited' && c.screenshots.element === edited.screenshots.element))
  send({ type: 'update', sessionId: 'sa', id: edited.id, text: 'live test' })
  await until(m => m.type === 'comments' && m.comments.some((c: any) => c.id === edited.id && c.text === 'live test'))
  inbox.length = 0
  send({ type: 'send', sessionId: 'sa', wake: true })
  const after = await until(m => m.type === 'comments' && m.sessionId === 'sa' && m.comments.every((c: any) => c.status === 'sent'))
  expect(after.comments.map((c: any) => c.text).sort()).toEqual(['junk draft', 'live test'])
  const file = JSON.parse(readFileSync(join(project, '.pintell', 'sa', 'comments.json'), 'utf8'))
  expect(file).toHaveLength(2)
  expect(existsSync(join(project, '.pintell', 'sa', 'screenshots', `${file[0].id}-element.png`))).toBe(true)
  inbox.length = 0
  send({ type: 'update', sessionId: 'sa', id: edited.id, text: 'changed after sending' })
  const late = await until(m => m.type === 'comments' && m.sessionId === 'sa')
  expect(late.comments.find((c: any) => c.id === edited.id).text).toBe('live test')
  ws.close()
}, 20_000)

test('many tabs adding comments at once lose nothing', async () => {
  const token = readFileSync(join(home, 'token'), 'utf8').trim()
  const open = () => new Promise<WebSocket>((resolve) => {
    const socket = new WebSocket(`ws://127.0.0.1:${PORT}/ws?token=${token}`, { headers: { origin: 'http://localhost:3000' } } as any)
    socket.onopen = () => resolve(socket)
  })
  const tabs = await Promise.all([open(), open(), open()])
  const errors: string[] = []
  for (const tab of tabs) {
    tab.onmessage = (event) => {
      const message = JSON.parse(String(event.data))
      if (message.type === 'error')
        errors.push(message.message)
    }
    tab.send(JSON.stringify({ type: 'hello', role: 'browser' }))
  }
  await new Promise(r => setTimeout(r, 200))
  for (let index = 0; index < 30; index++)
    tabs[index % 3].send(JSON.stringify({ type: 'add', sessionId: 'sa', comment: comment(`burst ${index}`), shots: { element: PNG } }))
  for (let attempt = 0; attempt < 100; attempt++) {
    const stored = JSON.parse(readFileSync(join(project, '.pintell', 'sa', 'comments.json'), 'utf8'))
    if (stored.filter((item: any) => item.text.startsWith('burst')).length === 30)
      break
    await new Promise(r => setTimeout(r, 50))
  }
  const stored = JSON.parse(readFileSync(join(project, '.pintell', 'sa', 'comments.json'), 'utf8'))
  expect(stored.filter((item: any) => item.text.startsWith('burst'))).toHaveLength(30)
  expect(errors).toEqual([])
  tabs.forEach(tab => tab.close())
}, 20_000)

test('starting Claude in a subfolder ignores .pintell without creating stray folders', () => {
  const repo = mkdtempSync(join(tmpdir(), 'pintell-sub-'))
  spawnSync('git', ['init', '-q'], { cwd: repo })
  const sub = join(repo, 'packages', 'web')
  spawnSync('mkdir', ['-p', sub])
  hook('session-start', { session_id: 'sub-1', cwd: sub }, a.pid!)
  const exclude = readFileSync(join(repo, '.git', 'info', 'exclude'), 'utf8')
  expect(exclude).toContain('/packages/web/.pintell/')
  expect(existsSync(join(sub, 'private'))).toBe(false)
  expect(existsSync(join(sub, 'var'))).toBe(false)
  rmSync(repo, { recursive: true, force: true })
})

test('a session that never receives comments never creates .pintell or resurrects a deleted folder', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'pintell-unused-'))
  hook('session-start', { session_id: 'unused-1', cwd: dir }, a.pid!)
  hook('prompt', { session_id: 'unused-1', cwd: dir, prompt: 'hello' }, a.pid!)
  expect(existsSync(join(dir, '.pintell'))).toBe(false)

  // Subscribing from a browser tab with nothing in unsent also creates nothing
  const token = readFileSync(join(home, 'token'), 'utf8').trim()
  const ws = new WebSocket(`ws://127.0.0.1:${PORT}/ws?token=${token}`, { headers: { origin: 'http://localhost:3000' } } as any)
  const inbox: any[] = []
  ws.onmessage = e => inbox.push(JSON.parse(String(e.data)))
  await new Promise(r => (ws.onopen = r))
  ws.send(JSON.stringify({ type: 'hello', role: 'browser' }))
  for (let i = 0; i < 100 && !inbox.some(m => m.type === 'sessions'); i++)
    await new Promise(r => setTimeout(r, 20))
  ws.send(JSON.stringify({ type: 'subscribe', sessionId: 'unused-1' }))
  for (let i = 0; i < 100 && !inbox.some(m => m.type === 'comments' && m.sessionId === 'unused-1'); i++)
    await new Promise(r => setTimeout(r, 20))
  ws.close()
  expect(existsSync(join(dir, '.pintell'))).toBe(false)

  hook('session-end', { session_id: 'unused-1', cwd: dir, reason: 'prompt_input_exit' }, a.pid!)
  expect(existsSync(join(dir, '.pintell'))).toBe(false)

  // Ending a session whose project directory was deleted does not recreate it
  hook('session-start', { session_id: 'deleted-1', cwd: dir }, a.pid!)
  rmSync(dir, { recursive: true, force: true })
  expect(existsSync(dir)).toBe(false)
  hook('session-end', { session_id: 'deleted-1', cwd: dir, reason: 'prompt_input_exit' }, a.pid!)
  expect(existsSync(dir)).toBe(false)
}, 15_000)

test('prunes .pintell and unsent once drafts are adopted and the session ends', async () => {
  const dir = mkdtempSync(join(tmpdir(), 'pintell-prune-'))
  try {
    hook('session-start', { session_id: 'p1', cwd: dir }, a.pid!)
    const token = readFileSync(join(home, 'token'), 'utf8').trim()
    const ws = new WebSocket(`ws://127.0.0.1:${PORT}/ws?token=${token}`, { headers: { origin: 'http://localhost:3000' } } as any)
    const inbox: any[] = []
    ws.onmessage = e => inbox.push(JSON.parse(String(e.data)))
    await new Promise(r => (ws.onopen = r))
    const until = async (fn: (m: any) => boolean) => { for (let i = 0; i < 100; i++) { const hit = inbox.find(fn); if (hit) return hit; await new Promise(r => setTimeout(r, 30)) } throw new Error('timeout') }
    ws.send(JSON.stringify({ type: 'hello', role: 'browser' }))
    await until(m => m.type === 'sessions' && m.sessions.some((s: any) => s.id === 'p1'))
    ws.send(JSON.stringify({ type: 'subscribe', sessionId: 'p1' }))
    ws.send(JSON.stringify({ type: 'add', sessionId: 'p1', comment: comment('temp draft') }))
    await until(m => m.type === 'comments' && m.sessionId === 'p1' && m.comments.length === 1)

    // Ending parks the draft into unsent and removes p1
    hook('session-end', { session_id: 'p1', cwd: dir, reason: 'prompt_input_exit' }, a.pid!)
    expect(existsSync(join(dir, '.pintell', 'p1'))).toBe(false)
    expect(existsSync(join(dir, '.pintell', 'unsent', 'comments.json'))).toBe(true)

    // Starting p2 and subscribing adopts the draft and cleans up unsent
    hook('session-start', { session_id: 'p2', cwd: dir }, b.pid!)
    inbox.length = 0
    ws.send(JSON.stringify({ type: 'subscribe', sessionId: 'p2' }))
    const adopted = await until(m => m.type === 'comments' && m.sessionId === 'p2' && m.comments.length === 1)
    expect(existsSync(join(dir, '.pintell', 'unsent'))).toBe(false)

    // Deleting the draft and ending p2 removes .pintell completely
    ws.send(JSON.stringify({ type: 'delete', sessionId: 'p2', id: adopted.comments[0].id }))
    await until(m => m.type === 'comments' && m.sessionId === 'p2' && m.comments.length === 0)
    ws.close()
    hook('session-end', { session_id: 'p2', cwd: dir, reason: 'prompt_input_exit' }, b.pid!)
    expect(existsSync(join(dir, '.pintell'))).toBe(false)
  }
  finally {
    rmSync(dir, { recursive: true, force: true })
  }
}, 20_000)
