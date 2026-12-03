import type { IncomingMessage } from 'node:http'
import type { WebSocket } from 'ws'
import type { BridgeToBrowser, BrowserMessage, PintellComment, SessionInfo, WakeVia } from '../shared/types'
import type { SessionRecord } from './registry'
import { timingSafeEqual } from 'node:crypto'
import { createReadStream, existsSync, mkdirSync, watch } from 'node:fs'
import { readFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { pipeline } from 'node:stream'
import { dirname, join } from 'node:path'
import process from 'node:process'
import { fileURLToPath } from 'node:url'
import { WebSocketServer } from 'ws'
import { BRIDGE_FEATURES, PROTOCOL, VERSION } from '../shared/constants'
import { port, screenshotsDir, sessionsDir } from './paths'
import { listSessions, toSessionInfo } from './registry'
import { allowedOrigin } from './origins'
import { addComment, adoptDrafts, deleteComment, isScreenshotName, moveDrafts, readComments, readSettings, updateComments, writeSettings } from './store'
import { getToken } from './token'
import { wakeText, wakeViaSocket } from './wake'

type SessionMessage =
  | { type: 'hello', role: 'session', pid: number, sessionId?: string, cwd: string }
  | { type: 'rpc', id: number, method: string, params?: Record<string, unknown> }

interface Client {
  queue: Promise<void>
  socket: WebSocket
  role: 'browser' | 'session' | null
  subscribed: string | null
  pid: number | null
}

const IDLE_EXIT_MS = 10 * 60 * 1000

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a)
  const right = Buffer.from(b)
  return left.length === right.length && timingSafeEqual(left, right)
}

// The widget bundle, for pages that load it from the bridge (the bookmarklet). It sits next to the
// npm package's cli.mjs, and in web/ next to the Claude Code plugin's bundle.
const here = dirname(fileURLToPath(import.meta.url))
const WIDGET_DIRS = [join(here, 'web'), here]

function widgetFile(name: string) {
  if (!/^[\w-]+\.js(?:\.map)?$/.test(name))
    return null
  for (const dir of WIDGET_DIRS) {
    const file = join(dir, name)
    if (existsSync(file))
      return file
  }
  return null
}

function requestToken(request: IncomingMessage, url: URL) {
  const header = request.headers.authorization?.replace(/^Bearer\s+/i, '')
  return header ?? url.searchParams.get('token') ?? ''
}

/**
 * Starts the local bridge between browser widgets and Claude Code sessions.
 */
export async function startBridge() {
  const token = getToken()
  const clients = new Set<Client>()
  let sessions: SessionRecord[] = []
  let sessionsJson = ''
  let lastBusy = Date.now()

  const send = (client: Client, message: unknown) => {
    if (client.socket.readyState === client.socket.OPEN)
      client.socket.send(JSON.stringify(message))
  }
  const browsers = () => [...clients].filter(client => client.role === 'browser')
  const channelFor = (pid: number) => [...clients].find(client => client.role === 'session' && client.pid === pid)
  const record = (sessionId: string) => sessions.find(session => session.id === sessionId)

  const sessionInfos = (): SessionInfo[] => sessions.map(session => toSessionInfo(session, !!channelFor(session.pid)))

  async function refreshSessions(force = false) {
    sessions = await listSessions()
    const json = JSON.stringify(sessionInfos())
    if (force || json !== sessionsJson) {
      sessionsJson = json
      const message: BridgeToBrowser = { type: 'sessions', sessions: sessionInfos() }
      browsers().forEach(client => send(client, message))
    }
  }

  async function pushComments(sessionId: string) {
    const session = record(sessionId)
    if (!session)
      return
    const message: BridgeToBrowser = {
      type: 'comments',
      sessionId,
      comments: await readComments(session.cwd, sessionId),
      settings: await readSettings(session.cwd),
    }
    browsers().filter(client => client.subscribed === sessionId).forEach(client => send(client, message))
  }

  async function wake(sessionId: string): Promise<WakeVia> {
    const session = record(sessionId)
    if (!session)
      return 'none'
    const pending = (await readComments(session.cwd, sessionId)).filter(comment => comment.status === 'sent')
    const text = wakeText(pending)
    const channel = channelFor(session.pid)
    let via: WakeVia = 'none'
    if (session.channel && channel) {
      send(channel, { type: 'wake', text })
      via = 'channel'
    }
    else if (await wakeViaSocket(session, text)) {
      via = 'socket'
    }
    else if (channel) {
      send(channel, { type: 'wake', text })
      via = 'channel'
    }
    const message: BridgeToBrowser = { type: 'woken', sessionId, via }
    browsers().forEach(client => send(client, message))
    return via
  }

  function withShotPaths(session: SessionRecord, comment: PintellComment) {
    const dir = screenshotsDir(session.cwd, session.id)
    return {
      ...comment,
      screenshots: {
        element: comment.screenshots.element ? join(dir, comment.screenshots.element) : undefined,
        viewport: comment.screenshots.viewport ? join(dir, comment.screenshots.viewport) : undefined,
      },
    }
  }

  async function handleRpc(client: Client, method: string, params: Record<string, unknown> = {}) {
    if (!sessions.some(session => session.pid === client.pid))
      await refreshSessions()
    const session = sessions.find(item => item.pid === client.pid)
    if (method === 'open') {
      const message: BridgeToBrowser = { type: 'open', sessionId: session?.id ?? null }
      const targets = browsers()
      targets.forEach(target => send(target, message))
      return { browsers: targets.length, sessionId: session?.id ?? null }
    }
    if (!session)
      throw new Error('This Claude Code session is not registered with Pintell yet. Restart the session so the Pintell SessionStart hook can run.')
    if (method === 'list') {
      const includeAll = params.all === true
      let picked: PintellComment[] = []
      await updateComments(session.cwd, session.id, (comments) => {
        picked = comments.filter(comment => includeAll ? comment.status !== 'draft' : comment.status === 'sent' || comment.status === 'seen')
        for (const comment of picked) {
          if (comment.status === 'sent') {
            comment.status = 'seen'
            comment.updatedAt = new Date().toISOString()
          }
        }
      })
      await pushComments(session.id)
      return { sessionId: session.id, comments: picked.map(comment => withShotPaths(session, comment)) }
    }
    if (method === 'reply' || method === 'resolve') {
      const id = String(params.id ?? '')
      const reply = typeof params.reply === 'string' ? params.reply.trim().slice(0, 5000) : null
      let found = false
      await updateComments(session.cwd, session.id, (comments) => {
        const comment = comments.find(item => item.id === id)
        if (!comment)
          return
        found = true
        if (reply)
          comment.reply = reply
        if (method === 'resolve')
          comment.status = 'done'
        comment.updatedAt = new Date().toISOString()
      })
      if (!found)
        throw new Error(`No comment with id ${id} in this session.`)
      await pushComments(session.id)
      return { ok: true }
    }
    throw new Error(`Unknown method ${method}`)
  }

  async function handleBrowser(client: Client, message: BrowserMessage) {
    if (message.type === 'hello') {
      client.role = 'browser'
      await refreshSessions()
      send(client, { type: 'sessions', sessions: sessionInfos() } satisfies BridgeToBrowser)
      return
    }
    if (message.type === 'move') {
      const from = record(message.from)
      const to = record(message.to)
      if (from && to) {
        await moveDrafts(from.cwd, from.id, to.cwd, to.id)
        await pushComments(from.id)
        await pushComments(to.id)
      }
      return
    }
    const session = record(message.sessionId)
    if (!session) {
      send(client, { type: 'error', message: 'That Claude Code session is no longer running.' } satisfies BridgeToBrowser)
      return
    }
    switch (message.type) {
      case 'subscribe':
        client.subscribed = session.id
        await adoptDrafts(session.cwd, session.id)
        break
      case 'add':
        await addComment(session.cwd, session.id, message.comment, message.shots)
        break
      case 'update':
        await updateComments(session.cwd, session.id, (comments) => {
          const comment = comments.find(item => item.id === message.id)
          if (comment?.status === 'draft' && message.text.trim()) {
            comment.text = message.text.trim().slice(0, 5000)
            comment.updatedAt = new Date().toISOString()
          }
        })
        break
      case 'delete':
        await deleteComment(session.cwd, session.id, message.id)
        break
      case 'send':
        await updateComments(session.cwd, session.id, (comments) => {
          for (const comment of comments) {
            if (comment.status === 'draft') {
              comment.status = 'sent'
              comment.updatedAt = new Date().toISOString()
            }
          }
        })
        await pushComments(session.id)
        if (message.wake)
          await wake(session.id)
        return
      case 'wake':
        await wake(session.id)
        return
      case 'settings':
        await writeSettings(session.cwd, message.settings)
        break
    }
    await pushComments(session.id)
  }

  const server = createServer(async (request, response) => {
    const url = new URL(request.url ?? '/', `http://127.0.0.1:${port}`)
    const origin = request.headers.origin
    if (origin && allowedOrigin(origin)) {
      response.setHeader('access-control-allow-origin', origin)
      response.setHeader('vary', 'origin')
    }
    if (url.pathname === '/health') {
      response.setHeader('content-type', 'application/json')
      response.end(JSON.stringify({ name: 'pintell', version: VERSION, protocol: PROTOCOL, pid: process.pid, features: Object.values(BRIDGE_FEATURES) }))
      return
    }
    const widget = url.pathname.match(/^\/web\/([^/]+)$/)
    if (widget) {
      // Only pages load the widget, and a page's script request always carries its origin.
      if (!origin || !allowedOrigin(origin)) {
        response.statusCode = 403
        response.end()
        return
      }
      const file = widgetFile(widget[1])
      const body = file ? await readFile(file).catch(() => null) : null
      if (!body) {
        response.statusCode = 404
        response.end()
        return
      }
      response.setHeader('content-type', file!.endsWith('.map') ? 'application/json' : 'text/javascript; charset=utf-8')
      response.setHeader('cache-control', 'no-cache')
      response.end(body)
      return
    }
    if (!safeEqual(requestToken(request, url), token) || !allowedOrigin(origin)) {
      response.statusCode = 401
      response.end()
      return
    }
    if (url.pathname === '/refresh' && request.method === 'POST') {
      await refreshSessions(true)
      for (const client of browsers()) {
        if (client.subscribed)
          await pushComments(client.subscribed)
      }
      response.end('ok')
      return
    }
    const shot = url.pathname.match(/^\/shots\/([\w-]+)\/([\w.-]+)$/)
    if (shot) {
      const session = record(shot[1])
      const file = session && isScreenshotName(shot[2]) ? join(screenshotsDir(session.cwd, session.id), shot[2]) : null
      if (!file || !existsSync(file)) {
        response.statusCode = 404
        response.end()
        return
      }
      response.setHeader('content-type', 'image/png')
      response.setHeader('cache-control', 'private, max-age=31536000, immutable')
      pipeline(createReadStream(file), response, (error) => {
        if (error && !response.headersSent) {
          response.statusCode = 404
          response.end()
        }
      })
      return
    }
    response.statusCode = 404
    response.end()
  })

  const wss = new WebSocketServer({ noServer: true, maxPayload: 64 * 1024 * 1024 })
  server.on('upgrade', (request, socket, head) => {
    const url = new URL(request.url ?? '/', `http://127.0.0.1:${port}`)
    if (url.pathname !== '/ws' || !safeEqual(requestToken(request, url), token) || !allowedOrigin(request.headers.origin)) {
      socket.write('HTTP/1.1 401 Unauthorized\r\n\r\n')
      socket.destroy()
      return
    }
    wss.handleUpgrade(request, socket, head, ws => wss.emit('connection', ws, request))
  })

  wss.on('connection', (socket: WebSocket) => {
    const client: Client = { queue: Promise.resolve(), socket, role: null, subscribed: null, pid: null }
    clients.add(client)
    lastBusy = Date.now()
    socket.on('message', (raw) => {
      client.queue = client.queue.then(() => handleMessage(raw)).catch(() => {})
    })
    const handleMessage = async (raw: unknown) => {
      let message: BrowserMessage | SessionMessage
      try {
        message = JSON.parse(String(raw))
      }
      catch {
        return
      }
      try {
        if (message.type === 'hello' && message.role === 'session') {
          client.role = 'session'
          client.pid = message.pid
          await refreshSessions(true)
          return
        }
        if (message.type === 'rpc') {
          try {
            send(client, { type: 'rpc-result', id: message.id, result: await handleRpc(client, message.method, message.params) })
          }
          catch (error) {
            send(client, { type: 'rpc-result', id: message.id, error: (error as Error).message })
          }
          return
        }
        await handleBrowser(client, message as BrowserMessage)
      }
      catch (error) {
        send(client, { type: 'error', message: (error as Error).message })
      }
    }
    socket.on('close', async () => {
      clients.delete(client)
      lastBusy = Date.now()
      if (client.role === 'session')
        await refreshSessions(true)
    })
  })

  mkdirSync(sessionsDir, { recursive: true, mode: 0o700 })
  let debounce: NodeJS.Timeout | undefined
  watch(sessionsDir, () => {
    clearTimeout(debounce)
    debounce = setTimeout(() => refreshSessions(), 150)
  })
  setInterval(() => refreshSessions(), 5000).unref()
  setInterval(() => {
    if (clients.size)
      lastBusy = Date.now()
    else if (Date.now() - lastBusy > IDLE_EXIT_MS)
      process.exit(0)
  }, 30_000).unref()

  await refreshSessions(true)
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject)
    server.listen(port, '127.0.0.1', () => resolve())
  })
  process.stdout.write(`[pintell] bridge listening on 127.0.0.1:${port}\n`)
}
