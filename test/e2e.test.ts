import type { ChildProcess } from 'node:child_process'
import { afterAll, beforeAll, expect, test } from 'bun:test'
import { execFileSync, spawn, spawnSync } from 'node:child_process'
import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs'
import net from 'node:net'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { Client } from '@modelcontextprotocol/sdk/client/index.js'
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js'
import { VERSION } from '../src/shared/constants'

const CLI = join(import.meta.dir, '..', 'claude-plugin', 'dist', 'pintell.mjs')
const PORT = 47990 + Math.floor(Math.random() * 9)
const home = mkdtempSync(join(tmpdir(), 'pintell-home-'))
const project = mkdtempSync(join(tmpdir(), 'pintell-project-'))
const socketPath = join(home, 'wake.sock')
const PNG = 'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='

let fakeClaude: ChildProcess
let wakeServer: net.Server
const wakeLines: string[] = []
let env: Record<string, string>

function hook(name: string, input: object) {
  const result = spawnSync('node', [CLI, 'hook', name], { input: JSON.stringify(input), env, encoding: 'utf8' })
  expect(result.status).toBe(0)
  return result.stdout
}

function browser(origin = 'http://localhost:5173') {
  const token = readFileSync(join(home, 'token'), 'utf8').trim()
  const socket = new WebSocket(`ws://127.0.0.1:${PORT}/ws?token=${token}`, { headers: { origin } } as any)
  const messages: any[] = []
  const waiters: { match: (message: any) => boolean, resolve: (message: any) => void }[] = []
  socket.onmessage = (event) => {
    const message = JSON.parse(String(event.data))
    messages.push(message)
    for (const waiter of [...waiters]) {
      if (waiter.match(message)) {
        waiters.splice(waiters.indexOf(waiter), 1)
        waiter.resolve(message)
      }
    }
  }
  const opened = new Promise<boolean>((resolve) => {
    socket.onopen = () => resolve(true)
    socket.onerror = () => resolve(false)
    socket.onclose = () => resolve(false)
  })
  return {
    socket,
    opened,
    send: (message: object) => socket.send(JSON.stringify(message)),
    next: (match: (message: any) => boolean) => {
      const found = messages.find(match)
      if (found) {
        messages.splice(messages.indexOf(found), 1)
        return Promise.resolve(found)
      }
      return new Promise<any>(resolve => waiters.push({ match, resolve }))
    },
    clear: () => messages.splice(0),
  }
}

beforeAll(async () => {
  execFileSync('git', ['init', '-q'], { cwd: project })
  fakeClaude = spawn('sleep', ['300'], { stdio: 'ignore' })
  wakeServer = net.createServer(connection => connection.on('data', data => wakeLines.push(...String(data).split('\n').filter(Boolean))))
  await new Promise<void>(resolve => wakeServer.listen(socketPath, resolve))
  env = {
    ...process.env as Record<string, string>,
    PINTELL_HOME: home,
    PINTELL_PORT: String(PORT),
    CLAUDE_PID: String(fakeClaude.pid),
    CLAUDE_CODE_MESSAGING_SOCKET: socketPath,
    CLAUDE_CODE_MESSAGING_TOKEN: 'socket-token',
  }
})

afterAll(() => {
  try {
    execFileSync('sh', ['-c', `lsof -ti tcp:${PORT} -sTCP:LISTEN | xargs kill`])
  }
  catch {}
  fakeClaude?.kill()
  wakeServer?.close()
  rmSync(home, { recursive: true, force: true })
  rmSync(project, { recursive: true, force: true })
})

test('full flow: register, comment, send, wake, read, resolve, delete, end', async () => {
  hook('session-start', { session_id: 's1', cwd: project, source: 'startup' })
  expect(existsSync(join(home, 'sessions', 's1.json'))).toBe(true)
  expect(readFileSync(join(project, '.git', 'info', 'exclude'), 'utf8')).toContain('.pintell/')

  const evil = browser('https://evil.example')
  expect(await evil.opened).toBe(false)

  const tab = browser()
  expect(await tab.opened).toBe(true)
  tab.send({ type: 'hello', role: 'browser', root: project })
  const sessions = await tab.next(message => message.type === 'sessions' && message.sessions.length)
  expect(sessions.sessions[0]).toMatchObject({ id: 's1', cwd: project, canWake: true })

  tab.send({ type: 'subscribe', sessionId: 's1' })
  tab.send({
    type: 'add',
    sessionId: 's1',
    shots: { element: PNG, viewport: PNG },
    comment: {
      url: 'http://localhost:5173/pricing',
      path: '/pricing',
      pageTitle: 'Pricing',
      viewport: { width: 1280, height: 800, dpr: 2 },
      colorScheme: 'dark',
      text: 'Make this button full width on mobile',
      element: { selector: 'main > button', xpath: '/html[1]/body[1]/main[1]/button[1]', tag: 'button', text: 'Buy', html: '<button>Buy</button>', components: ['BuyButton'], source: 'src/BuyButton.vue:3:3', rect: { x: 0, y: 0, width: 10, height: 10 }, offsetX: 0.5, offsetY: 0.5 },
    },
  })
  const added = await tab.next(message => message.type === 'comments' && message.comments.length === 1)
  const comment = added.comments[0]
  expect(comment.status).toBe('draft')
  const shotFile = join(project, '.pintell', 's1', 'screenshots', comment.screenshots.element)
  expect(existsSync(shotFile)).toBe(true)

  const token = readFileSync(join(home, 'token'), 'utf8').trim()
  const image = await fetch(`http://127.0.0.1:${PORT}/shots/s1/${comment.screenshots.element}?token=${token}`)
  expect(image.headers.get('content-type')).toBe('image/png')
  expect((await fetch(`http://127.0.0.1:${PORT}/shots/s1/${comment.screenshots.element}`)).status).toBe(401)

  expect(hook('prompt', { session_id: 's1', cwd: project, prompt: 'hello' })).toBe('')

  tab.send({ type: 'send', sessionId: 's1', wake: true })
  const woken = await tab.next(message => message.type === 'woken')
  expect(woken.via).toBe('socket')
  await new Promise(resolve => setTimeout(resolve, 100))
  expect(JSON.parse(wakeLines[0])).toEqual({ type: 'auth', token: 'socket-token' })
  expect(JSON.parse(wakeLines[1]).message.content).toContain('Make this button full width on mobile')

  expect(hook('prompt', { session_id: 's1', cwd: project, prompt: 'again' })).toContain('1 new comment(s)')

  const transport = new StdioClientTransport({ command: 'node', args: [CLI, 'mcp'], env, cwd: project })
  const mcp = new Client({ name: 'test', version: '0.0.0' })
  await mcp.connect(transport)
  const tools = await mcp.listTools()
  expect(tools.tools.map(tool => tool.name).sort()).toEqual(['pintell_get_comments', 'pintell_open', 'pintell_reply', 'pintell_resolve'])
  expect(mcp.getServerCapabilities()?.experimental).toHaveProperty('claude/channel')

  await new Promise(resolve => setTimeout(resolve, 300))
  const listed = await mcp.callTool({ name: 'pintell_get_comments', arguments: {} }) as any
  const payload = JSON.parse(listed.content[0].text)
  expect(payload.comments).toHaveLength(1)
  expect(payload.comments[0].screenshots.viewport).toBe(join(project, '.pintell', 's1', 'screenshots', `${comment.id}-viewport.png`))
  expect(payload.comments[0].status).toBe('seen')

  tab.clear()
  await mcp.callTool({ name: 'pintell_resolve', arguments: { id: comment.id, reply: 'Done in BuyButton.vue' } })
  const resolved = await tab.next(message => message.type === 'comments' && message.comments[0]?.status === 'done')
  expect(resolved.comments[0].reply).toBe('Done in BuyButton.vue')

  const opened = await mcp.callTool({ name: 'pintell_open', arguments: {} }) as any
  expect(opened.content[0].text).toContain('Opened Pintell in 1')
  expect((await tab.next(message => message.type === 'open')).sessionId).toBe('s1')

  tab.send({ type: 'delete', sessionId: 's1', id: comment.id })
  await tab.next(message => message.type === 'comments' && message.comments.length === 0)
  expect(existsSync(shotFile)).toBe(false)

  await mcp.close()
  tab.socket.close()

  hook('session-end', { session_id: 's1', cwd: project, reason: 'prompt_input_exit' })
  expect(existsSync(join(project, '.pintell', 's1'))).toBe(false)
  expect(existsSync(join(home, 'sessions', 's1.json'))).toBe(false)
}, 30_000)

test('keeps comments after the session ends when the switch is off', async () => {
  hook('session-start', { session_id: 's2', cwd: project, source: 'startup' })
  const tab = browser()
  await tab.opened
  tab.send({ type: 'hello', role: 'browser' })
  await tab.next(message => message.type === 'sessions' && message.sessions.some((item: any) => item.id === 's2'))
  tab.send({ type: 'subscribe', sessionId: 's2' })
  tab.send({ type: 'settings', sessionId: 's2', settings: { deleteOnSessionEnd: false } })
  await tab.next(message => message.type === 'comments' && message.settings.deleteOnSessionEnd === false)
  tab.send({ type: 'add', sessionId: 's2', comment: { url: 'x', path: '/', pageTitle: '', viewport: { width: 1, height: 1, dpr: 1 }, colorScheme: 'light', text: 'keep me', element: { selector: 'body', xpath: '/html[1]/body[1]', tag: 'body', text: '', html: '', components: [], source: null, rect: { x: 0, y: 0, width: 1, height: 1 }, offsetX: 0, offsetY: 0 } } })
  await tab.next(message => message.type === 'comments' && message.comments.length === 1)
  tab.socket.close()

  hook('session-end', { session_id: 's2', cwd: project, reason: 'other' })
  expect(existsSync(join(project, '.pintell', 's2', 'comments.json'))).toBe(true)
}, 15_000)

test('unsent comments survive switching sessions and closing the terminal', async () => {
  const second = spawn('sleep', ['300'], { stdio: 'ignore' })
  const third = spawn('sleep', ['300'], { stdio: 'ignore' })
  const run = (name: string, input: object, pid: number) => {
    const result = spawnSync('node', [CLI, 'hook', name], { input: JSON.stringify(input), env: { ...env, CLAUDE_PID: String(pid) }, encoding: 'utf8' })
    expect(result.status).toBe(0)
  }
  try {
    hook('session-start', { session_id: 'a1', cwd: project, source: 'startup' })
    run('session-start', { session_id: 'b2', cwd: project, source: 'startup' }, second.pid!)
    run('prompt', { session_id: 'b2', cwd: project, prompt: '<channel source="plugin:pintell:pintell">Pintell: 1 comment</channel>' }, second.pid!)
    run('prompt', { session_id: 'b2', cwd: project, prompt: 'Fix the apartment board' }, second.pid!)

    const tab = browser()
    await tab.opened
    tab.send({ type: 'hello', role: 'browser' })
    const listed = await tab.next(message => message.type === 'sessions' && message.sessions.length >= 2)
    expect(listed.sessions.find((item: any) => item.id === 'b2').title).toBe('Fix the apartment board')

    tab.send({ type: 'subscribe', sessionId: 'a1' })
    tab.send({ type: 'add', sessionId: 'a1', shots: { element: PNG }, comment: { url: 'x', path: '/', pageTitle: '', viewport: { width: 1, height: 1, dpr: 1 }, colorScheme: 'light', text: 'draft that moves', element: { selector: 'body', xpath: '/html[1]/body[1]', tag: 'body', text: '', html: '', components: [], source: null, rect: { x: 0, y: 0, width: 1, height: 1 }, offsetX: 0, offsetY: 0 } } })
    const added = await tab.next(message => message.type === 'comments' && message.sessionId === 'a1' && message.comments.some((item: any) => item.text === 'draft that moves'))
    expect(added.comments.some((item: any) => item.text === 'keep me')).toBe(true)
    const shot = added.comments.find((item: any) => item.text === 'draft that moves').screenshots.element

    tab.send({ type: 'move', from: 'a1', to: 'b2' })
    tab.send({ type: 'subscribe', sessionId: 'b2' })
    const moved = await tab.next(message => message.type === 'comments' && message.sessionId === 'b2' && message.comments.some((item: any) => item.text === 'draft that moves'))
    expect(moved.comments.find((item: any) => item.text === 'draft that moves').status).toBe('draft')
    expect(existsSync(join(project, '.pintell', 'b2', 'screenshots', shot))).toBe(true)

    run('session-end', { session_id: 'b2', cwd: project, reason: 'prompt_input_exit' }, second.pid!)
    expect(existsSync(join(project, '.pintell', 'b2', 'screenshots', shot))).toBe(false)
    expect(existsSync(join(project, '.pintell', 'unsent', 'screenshots', shot))).toBe(true)

    run('session-start', { session_id: 'c3', cwd: project, source: 'startup' }, third.pid!)
    await tab.next(message => message.type === 'sessions' && message.sessions.some((item: any) => item.id === 'c3'))
    tab.send({ type: 'subscribe', sessionId: 'c3' })
    const adopted = await tab.next(message => message.type === 'comments' && message.sessionId === 'c3' && message.comments.length > 0)
    expect(adopted.comments.map((item: any) => item.text)).toContain('draft that moves')
    expect(existsSync(join(project, '.pintell', 'c3', 'screenshots', shot))).toBe(true)
    tab.socket.close()
  }
  finally {
    second.kill()
    third.kill()
  }
}, 20_000)

test('serves the widget to local pages and prints a bookmarklet that loads it', async () => {
  expect(spawnSync('node', [CLI, 'start'], { env, encoding: 'utf8' }).status).toBe(0)
  const health = await (await fetch(`http://127.0.0.1:${PORT}/health`)).json()
  expect(health.features).toContain('web')
  expect(health.version).toBe(VERSION)
  const base = `http://127.0.0.1:${PORT}/web`
  const local = { origin: 'http://localhost:5173' }

  const client = await fetch(`${base}/client.js`, { headers: local })
  expect(client.status).toBe(200)
  expect(client.headers.get('content-type')).toContain('text/javascript')
  expect(client.headers.get('access-control-allow-origin')).toBe(local.origin)
  const code = await client.text()
  expect(code).toContain('mount')
  expect(code).not.toContain('sourceMappingURL')
  for (const chunk of code.matchAll(/import\("\.\/([\w-]+\.js)"\)/g))
    expect((await fetch(`${base}/${chunk[1]}`, { headers: local })).status).toBe(200)

  expect((await fetch(`${base}/client.js`, { headers: { origin: 'https://example.com' } })).status).toBe(403)
  expect((await fetch(`${base}/client.js`)).status).toBe(403)
  expect((await fetch(`${base}/client.js.map`, { headers: local })).status).toBe(404)
  expect((await fetch(`${base}/missing.js`, { headers: local })).status).toBe(404)
  expect((await fetch(`${base}/..%2Ftoken`, { headers: local })).status).toBe(404)
  expect((await fetch(`${base}/pintell.mjs`, { headers: local })).status).toBe(404)

  const token = readFileSync(join(home, 'token'), 'utf8').trim()
  const printed = spawnSync('node', [CLI, 'bookmarklet', '--root', project], { env, encoding: 'utf8' })
  expect(printed.status).toBe(0)
  const url = printed.stdout.trim()
  expect(url.startsWith('javascript:')).toBe(true)
  const source = decodeURIComponent(url.slice('javascript:'.length))
  expect(source).toContain(`http://127.0.0.1:${PORT}/web/client.js`)
  expect(source).toContain(JSON.stringify({ port: PORT, token, open: true, root: project }))

  expect(spawnSync('node', [CLI, 'bookmarklet', `--root=${project}`], { env, encoding: 'utf8' }).stdout.trim()).toBe(url)
  for (const args of [['--root'], ['--root', '--other'], ['--root='], ['--other']])
    expect(spawnSync('node', [CLI, 'bookmarklet', ...args], { env, encoding: 'utf8' }).status).toBe(1)
})

test('the bookmarklet stops on other sites and explains what went wrong', async () => {
  const url = spawnSync('node', [CLI, 'bookmarklet'], { env: { ...env, PINTELL_ALLOWED_ORIGINS: 'https://dev.example.org' }, encoding: 'utf8' }).stdout.trim()
  const source = decodeURIComponent(url.slice('javascript:'.length))
  async function run(page: { hostname: string, origin?: string, widget?: boolean, health?: object | null }) {
    const alerts: string[] = []
    const fetched: string[] = []
    let opened = 0
    const location = { hostname: page.hostname, origin: page.origin ?? `http://${page.hostname}` }
    const document = { querySelector: () => page.widget ? {} : null }
    const window = { pintell: { open: () => opened++ } }
    const fetch = async (target: string) => {
      fetched.push(target)
      if (!page.health)
        throw new TypeError('Failed to fetch')
      return { json: async () => page.health }
    }
    // eslint-disable-next-line no-new-func
    await new Function('location', 'document', 'window', 'fetch', 'alert', `return ${source}`)(location, document, window, fetch, (text: string) => alerts.push(text))
    return { alerts, fetched, opened }
  }

  for (const hostname of ['example.com', 'localhost.example.com', 'evil.test.com', 'xlocal']) {
    const result = await run({ hostname, health: { features: ['web'] } })
    expect(result.fetched).toEqual([])
    expect(result.alerts[0]).toContain('only runs on local pages')
  }
  expect((await run({ hostname: 'dev.example.org', origin: 'https://dev.example.org' })).fetched).toHaveLength(1)

  const present = await run({ hostname: 'localhost', widget: true })
  expect(present).toEqual({ alerts: [], fetched: [], opened: 1 })

  const down = await run({ hostname: 'app.localhost', health: null })
  expect(down.alerts[0]).toContain('can\'t reach the bridge')

  const old = await run({ hostname: '127.0.0.1', health: { name: 'pintell', version: '0.3.11', protocol: 1 } })
  expect(old.alerts[0]).toContain('too old')
  expect(old.alerts[0]).toContain('npx pintell restart')
})

test('a newer pintell replaces an older bridge, and restart replaces any', async () => {
  execFileSync('sh', ['-c', `lsof -ti tcp:${PORT} -sTCP:LISTEN | xargs kill; true`])
  const dir = mkdtempSync(join(tmpdir(), 'pintell-old-'))
  const oldBridge = join(dir, 'pintell.mjs')
  writeFileSync(oldBridge, `import http from 'node:http'
http.createServer((req, res) => res.end(JSON.stringify({ name: 'pintell', version: '0.3.11', protocol: 1 }))).listen(${PORT}, '127.0.0.1')
`)
  const old = spawn('node', [oldBridge, 'bridge'], { stdio: 'ignore' })
  try {
    for (let attempt = 0; attempt < 50 && !(await fetch(`http://127.0.0.1:${PORT}/health`).catch(() => null)); attempt++)
      await new Promise(resolve => setTimeout(resolve, 100))
    expect((await (await fetch(`http://127.0.0.1:${PORT}/health`)).json()).version).toBe('0.3.11')

    expect(spawnSync('node', [CLI, 'start'], { env, encoding: 'utf8' }).status).toBe(0)
    const health = await (await fetch(`http://127.0.0.1:${PORT}/health`)).json()
    expect(health.version).toBe(VERSION)
    expect(health.features).toContain('web')
    expect(old.exitCode !== null || old.signalCode !== null).toBe(true)

    expect(spawnSync('node', [CLI, 'restart'], { env, encoding: 'utf8' }).stdout).toContain('bridge restarted')
    const restarted = await (await fetch(`http://127.0.0.1:${PORT}/health`)).json()
    expect(restarted.pid).not.toBe(health.pid)
  }
  finally {
    old.kill()
    rmSync(dir, { recursive: true, force: true })
  }
})
