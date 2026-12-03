<script setup lang="ts">
import type { Shots } from './capture'
import type { BridgeToBrowser, ClientConfig, CommentStatus, PintellComment, PintellElement, PintellSettings, SessionInfo } from '../shared/types'
import { computed, nextTick, onBeforeUnmount, onMounted, ref, shallowRef, watch } from 'vue'
import { DEFAULT_ACCENT, DEFAULT_BACKGROUND, DEFAULT_PORT } from '../shared/constants'
import pinImage from './pin.webp'
import { describeElement, findElement, inspectElement } from './inspect'
import { EDGE_GAP, ICON_SIZE, clampPanel, iconPoint, nearestSpot, panelFromPoint, shouldMinimize, type IconSpot } from './placement'
import { altClickKeys, listenShortcuts, toggleKeys } from './shortcuts'
import { connectBridge } from './socket'

interface Draft {
  element: PintellElement
  x: number
  y: number
  originX: number
  originY: number
  shots: Promise<Shots | null>
  /** Set when the card edits a comment that was added but not sent. */
  editing: { id: string, text: string, resumePicking: boolean } | null
}

interface Pin {
  comment: PintellComment
  number: number
  x: number
  y: number
}

type Phase = 'picking' | 'writing' | 'ready' | 'working' | 'waiting' | 'idle'

const props = defineProps<{ config: ClientConfig }>()

const STATUS: Record<CommentStatus, string> = {
  draft: 'Not sent yet',
  sent: 'Sent',
  seen: 'Claude is on it',
  done: 'Done',
}

const host = shallowRef<HTMLElement | null>(null)
const rootEl = ref<HTMLElement>()
const stackEl = ref<HTMLElement>()
const draftEl = ref<HTMLElement>()
const stackHidden = ref(false)
const mini = ref<{ x: number, y: number, side: 'left' | 'right' }>({ x: 0, y: 0, side: 'right' })
const MINI_WIDTH = 160
const MINI_HEIGHT = 40
const draftInput = ref<HTMLTextAreaElement>()
const accent = computed(() => props.config.accent ?? DEFAULT_ACCENT)
const paper = computed(() => props.config.background ?? DEFAULT_BACKGROUND)
const port = computed(() => props.config.port ?? DEFAULT_PORT)
const rootKey = computed(() => `pintell:${props.config.root ?? location.host}`)

const visible = ref(sessionStorage.getItem('pintell:visible') === '1')
const connected = ref(false)
const sessions = ref<SessionInfo[]>([])
const sessionId = ref<string | null>(null)
const menuOpen = ref(false)
const settingsOpen = ref(false)
const copied = ref(false)
const CHANNEL_COMMAND = 'claude --dangerously-load-development-channels plugin:pintell@pintell'
const listOpen = ref(true)
const comments = ref<PintellComment[]>([])
const settings = ref<PintellSettings>({ deleteOnSessionEnd: true, wakeOnSend: true, screenshots: true })
const picking = ref(false)
const hover = shallowRef<{ rect: DOMRect, label: string } | null>(null)
const draft = shallowRef<Draft | null>(null)
const draftText = ref('')
const saving = ref(false)
const pins = shallowRef<Pin[]>([])
const activeId = ref<string | null>(null)
const notice = ref<string | null>(null)
const working = ref(false)

const dock = loadDock()
const drag = { active: false, moved: false, startX: 0, startY: 0, fromX: 0, fromY: 0 }

function loadDock() {
  try {
    const saved = JSON.parse(localStorage.getItem('pintell:dock') ?? '')
    if (typeof saved.x === 'number' && typeof saved.y === 'number')
      return { x: saved.x as number, y: saved.y as number }
  }
  catch {}
  return { x: 0, y: 0 }
}

const viewport = ref({ width: window.innerWidth, height: window.innerHeight })
const iconSpot = ref<IconSpot | null>(loadIcon())
const minimized = computed(() => !!iconSpot.value)
const iconDragging = ref<{ x: number, y: number } | null>(null)
const willMinimize = ref(false)
/** True when the window, not the user, folded the panel: it unfolds again once there is room. */
let autoMinimized = false
let stackObserver: ResizeObserver | null = null

const iconAt = computed(() => iconDragging.value ?? (iconSpot.value ? iconPoint(iconSpot.value, viewport.value) : { x: 0, y: 0 }))

function loadIcon(): IconSpot | null {
  try {
    const saved = JSON.parse(localStorage.getItem('pintell:icon') ?? 'null')
    if (saved && ['left', 'right', 'top', 'bottom'].includes(saved.edge) && typeof saved.along === 'number')
      return { edge: saved.edge, along: saved.along }
  }
  catch {}
  return null
}

function savePlacement() {
  localStorage.setItem('pintell:dock', JSON.stringify(dock))
  if (iconSpot.value && !autoMinimized)
    localStorage.setItem('pintell:icon', JSON.stringify(iconSpot.value))
  else
    localStorage.removeItem('pintell:icon')
}

function dockSize() {
  const element = stackEl.value?.querySelector<HTMLElement>('.pt-dock')
  return { width: element?.offsetWidth ?? 560, height: element?.offsetHeight ?? 80 }
}

function stackSize() {
  return { width: stackEl.value?.offsetWidth ?? 560, height: stackEl.value?.offsetHeight ?? 80 }
}

/** Where the panel is drawn: the saved position, moved just enough to be fully on screen. */
function shownDock() {
  return drag.moved ? { x: dock.x, y: dock.y } : clampPanel(dock, stackSize(), viewport.value)
}

function applyDock() {
  const stack = stackEl.value
  if (!stack)
    return
  const at = shownDock()
  stack.style.transform = `translate(calc(-50% + ${at.x}px), ${at.y}px)`
  if (minimized.value) {
    // `scale` also shrinks the offset in `transform`, so the flight has to make up for it.
    const size = stackSize()
    const scale = 0.24
    const centerX = viewport.value.width / 2 + size.width / 2 + scale * (at.x - size.width / 2)
    const centerY = viewport.value.height - EDGE_GAP - size.height / 2 + scale * at.y
    stack.style.setProperty('--fly-x', `${iconAt.value.x + ICON_SIZE / 2 - centerX}px`)
    stack.style.setProperty('--fly-y', `${iconAt.value.y + ICON_SIZE / 2 - centerY}px`)
    stack.style.setProperty('--fly-origin', '50% 50%')
  }
}

function minimize(auto: boolean) {
  const size = dockSize()
  const center = { x: viewport.value.width / 2 + dock.x, y: viewport.value.height - EDGE_GAP + dock.y - size.height / 2 }
  iconSpot.value = nearestSpot(center, viewport.value)
  autoMinimized = auto
  menuOpen.value = false
  settingsOpen.value = false
  stackHidden.value = false
  applyDock()
}

function restore() {
  if (!iconSpot.value)
    return
  const center = { x: iconAt.value.x + ICON_SIZE / 2, y: iconAt.value.y + ICON_SIZE / 2 }
  Object.assign(dock, clampPanel(panelFromPoint(center, dockSize(), viewport.value), dockSize(), viewport.value))
  iconSpot.value = null
  autoMinimized = false
  savePlacement()
  applyDock()
  nextTick(avoidDraft)
}

function checkPlacement() {
  if (!stackEl.value || drag.active)
    return
  const off = shouldMinimize(dock, dockSize(), viewport.value)
  if (!minimized.value && off)
    minimize(true)
  else if (minimized.value && autoMinimized && !off)
    iconSpot.value = null
  applyDock()
}

function onResize() {
  viewport.value = { width: window.innerWidth, height: window.innerHeight }
  checkPlacement()
  updatePins()
}

watch(stackEl, (element) => {
  stackObserver?.disconnect()
  if (!element)
    return
  stackObserver = new ResizeObserver(applyDock)
  stackObserver.observe(element)
  checkPlacement()
}, { flush: 'post' })

const session = computed(() => sessions.value.find(item => item.id === sessionId.value) ?? null)
const drafts = computed(() => comments.value.filter(comment => comment.status === 'draft'))
const newestFirst = computed(() => [...comments.value].reverse())
const numbered = computed(() => new Map(comments.value.map((comment, index) => [comment.id, index + 1])))
const slotEl = ref<HTMLElement>()
const slotSize = ref<{ w: number, h: number } | null>(null)
const slotReady = ref(false)
let slotObserver: ResizeObserver | null = null

function measureSlot() {
  const panel = slotEl.value?.querySelector<HTMLElement>(`[data-panel="${topPanel.value}"]`)
  if (!panel)
    return
  const read = () => {
    slotSize.value = { w: panel.offsetWidth, h: panel.offsetHeight }
  }
  read()
  slotObserver?.disconnect()
  slotObserver = new ResizeObserver(read)
  slotObserver.observe(panel)
  if (!slotReady.value)
    requestAnimationFrame(() => (slotReady.value = true))
}

const topPanel = computed(() => {
  if (menuOpen.value)
    return 'menu'
  if (settingsOpen.value)
    return 'settings'
  if (!comments.value.length)
    return null
  return listOpen.value ? 'list' : 'reopen'
})
const repliesCount = computed(() => comments.value.filter(comment => comment.reply).length)
const pending = computed(() => comments.value.filter(comment => comment.status === 'sent' || comment.status === 'seen'))

const phase = computed<Phase>(() => {
  if (draft.value)
    return 'writing'
  if (picking.value)
    return 'picking'
  if (drafts.value.length)
    return 'ready'
  if (working.value || comments.value.some(comment => comment.status === 'seen'))
    return 'working'
  if (pending.value.length)
    return 'waiting'
  return 'idle'
})

const title = computed(() => {
  if (!connected.value)
    return 'Pintell is not connected'
  if (!session.value)
    return 'Start Claude Code to begin'
  switch (phase.value) {
    case 'picking':
      return comments.value.length ? 'Select another element' : 'Select an element to talk to Claude'
    case 'writing':
      return draft.value?.editing ? 'Edit your comment' : 'Tell Claude what to change'
    case 'ready':
      return drafts.value.length === 1 ? '1 comment ready' : `${drafts.value.length} comments ready`
    case 'working':
      return 'Claude is working on it'
    case 'waiting':
      return 'Waiting for Claude'
    default:
      return 'Selection paused'
  }
})

const subtitle = computed(() => {
  if (!connected.value)
    return 'Open a Claude Code session with the Pintell plugin'
  if (!session.value)
    return 'Pintell sends your comments to a Claude Code session'
  if (phase.value === 'writing')
    return draft.value?.editing ? 'Claude gets it when you press Send' : 'Be specific, Claude also sees a screenshot'
  return null
})

let bridge: ReturnType<typeof connectBridge> | null = null
let openRequest: string | null = null

function clock(value: string) {
  return new Date(value).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

function sessionName(item: SessionInfo) {
  return item.title || `Session started at ${clock(item.startedAt)}`
}

function folderName(path: string) {
  return path.split('/').filter(Boolean).pop() ?? path
}

function ago(value: string) {
  const seconds = Math.max(0, (Date.now() - new Date(value).getTime()) / 1000)
  if (seconds < 60)
    return 'just now'
  if (seconds < 3600)
    return `${Math.floor(seconds / 60)} min ago`
  if (seconds < 86400)
    return `${Math.floor(seconds / 3600)} h ago`
  return `${Math.floor(seconds / 86400)} d ago`
}

function elementLabel(element: PintellElement) {
  return element.components[0] ? `${element.components[0]} · ${element.tag}` : element.tag
}

function shotUrl(comment: PintellComment, kind: 'element' | 'viewport') {
  const name = comment.screenshots[kind]
  if (!name)
    return null
  return `http://127.0.0.1:${port.value}/shots/${comment.sessionId}/${name}?token=${encodeURIComponent(props.config.token)}`
}

function openShot(comment: PintellComment) {
  const url = shotUrl(comment, 'viewport') ?? shotUrl(comment, 'element')
  if (url)
    window.open(url, '_blank', 'noopener')
}

function pickDefaultSession(list: SessionInfo[]) {
  if (openRequest && list.some(item => item.id === openRequest))
    return openRequest
  const remembered = localStorage.getItem(`${rootKey.value}:session`)
  if (remembered && list.some(item => item.id === remembered))
    return remembered
  const root = props.config.root
  const inside = (path: string, folder: string) => path === folder || path.startsWith(`${folder.replace(/\/+$/, '')}/`)
  const matching = root ? list.filter(item => inside(root, item.cwd) || inside(item.cwd, root)) : []
  const pool = matching.length ? matching : list
  return [...pool].sort((a, b) => b.lastActive.localeCompare(a.lastActive))[0]?.id ?? null
}

function toggleMenu() {
  settingsOpen.value = false
  menuOpen.value = !menuOpen.value
}

function toggleSettings() {
  menuOpen.value = false
  settingsOpen.value = !settingsOpen.value
}

async function copyCommand() {
  try {
    await navigator.clipboard.writeText(CHANNEL_COMMAND)
    copied.value = true
    setTimeout(() => (copied.value = false), 1600)
  }
  catch {
    flash(CHANNEL_COMMAND)
  }
}

function selectSession(id: string) {
  menuOpen.value = false
  if (id === sessionId.value)
    return
  const previous = sessionId.value
  if (previous && drafts.value.length)
    bridge?.send({ type: 'move', from: previous, to: id })
  sessionId.value = id
  localStorage.setItem(`${rootKey.value}:session`, id)
}

watch(sessionId, (id) => {
  comments.value = []
  if (id)
    bridge?.send({ type: 'subscribe', sessionId: id })
})

function onBridgeMessage(message: BridgeToBrowser) {
  if (message.type === 'sessions') {
    const previous = sessions.value.find(item => item.id === sessionId.value)
    sessions.value = message.sessions
    if (!sessionId.value || !message.sessions.some(item => item.id === sessionId.value)) {
      sessionId.value = pickDefaultSession(message.sessions)
      const next = sessions.value.find(item => item.id === sessionId.value)
      if (previous && next)
        flash(`"${sessionName(previous)}" closed. Your unsent comments now go to "${sessionName(next)}".`)
      else if (previous)
        flash(`"${sessionName(previous)}" closed. Your unsent comments are kept until you open Claude Code again.`)
    }
  }
  else if (message.type === 'comments' && message.sessionId === sessionId.value) {
    comments.value = message.comments
    settings.value = message.settings
    const editing = draft.value?.editing
    if (editing && !comments.value.some(item => item.id === editing.id && item.status === 'draft')) {
      endEdit()
      flash('That comment was sent or deleted, so it can no longer be edited.')
    }
    if (!pending.value.length)
      working.value = false
    nextTick(updatePins)
    if (!draftRestored) {
      draftRestored = true
      restoreDraft()
    }
  }
  else if (message.type === 'open') {
    openRequest = message.sessionId
    if (message.sessionId && sessions.value.some(item => item.id === message.sessionId))
      selectSession(message.sessionId)
    open()
  }
  else if (message.type === 'woken' && message.sessionId === sessionId.value) {
    working.value = message.via !== 'none'

  }
  else if (message.type === 'error') {
    flash(message.message)
  }
}

let noticeTimer: ReturnType<typeof setTimeout> | undefined
function flash(text: string) {
  notice.value = text
  clearTimeout(noticeTimer)
  noticeTimer = setTimeout(() => (notice.value = null), 4200)
}

function open() {
  visible.value = true
  if (!draft.value)
    startPicking()
}

function close() {
  cancelDrag()
  stopPicking()
  draft.value = null
  menuOpen.value = false
  settingsOpen.value = false
  visible.value = false
}

function toggle() {
  if (draft.value)
    return
  if (!visible.value)
    open()
  else if (!picking.value && !draft.value)
    startPicking()
  else
    close()
}

watch(visible, value => sessionStorage.setItem('pintell:visible', value ? '1' : '0'))

function isOwn(event: Event) {
  return !!host.value && event.composedPath().includes(host.value)
}

function targetAt(x: number, y: number) {
  const element = document.elementFromPoint(x, y)
  return element && element !== host.value ? element : null
}

function onPickMove(event: PointerEvent) {
  if (isOwn(event)) {
    hover.value = null
    return
  }
  const target = targetAt(event.clientX, event.clientY)
  hover.value = target ? { rect: target.getBoundingClientRect(), label: describeElement(target).label.replace(' › ', ' · ') } : null
}

function swallow(event: Event) {
  if (isOwn(event))
    return
  event.preventDefault()
  event.stopPropagation()
}

function onPickClick(event: MouseEvent) {
  if (isOwn(event))
    return
  swallow(event)
  const target = targetAt(event.clientX, event.clientY)
  stopPicking()
  if (target)
    startDraft(target, event.clientX, event.clientY)
}

const PICK_SWALLOW = ['pointerdown', 'mousedown', 'pointerup', 'mouseup', 'dblclick', 'contextmenu'] as const

function startPicking() {
  if (picking.value)
    return
  draft.value = null
  menuOpen.value = false
  picking.value = true
  if (connected.value && sessionId.value && settings.value.screenshots)
    loadCapture().catch(() => {})
  document.documentElement.style.setProperty('cursor', 'crosshair', 'important')
  window.addEventListener('pointermove', onPickMove, true)
  window.addEventListener('click', onPickClick, true)
  PICK_SWALLOW.forEach(name => window.addEventListener(name, swallow, true))
}

function stopPicking() {
  picking.value = false
  hover.value = null
  document.documentElement.style.removeProperty('cursor')
  window.removeEventListener('pointermove', onPickMove, true)
  window.removeEventListener('click', onPickClick, true)
  PICK_SWALLOW.forEach(name => window.removeEventListener(name, swallow, true))
}

let captureCode: Promise<typeof import('./capture')> | null = null

/** Loads the screenshot code the first time it is needed. */
function loadCapture() {
  captureCode ??= import('./capture').catch((error) => {
    captureCode = null
    throw error
  })
  return captureCode
}

function draftSpot(clientX: number, clientY: number) {
  const width = 320
  const height = 200
  const x = Math.min(Math.max(16, clientX - width / 2), window.innerWidth - width - 16)
  const below = clientY + 16 + height < window.innerHeight - 120
  const y = below ? clientY + 16 : Math.max(16, clientY - 16 - height)
  return { x, y, originX: clientX - x, originY: below ? 0 : height }
}

function startDraft(target: Element, clientX: number, clientY: number) {
  visible.value = true
  draft.value = {
    ...draftSpot(clientX, clientY),
    element: inspectElement(target, clientX, clientY, props.config.root),
    shots: settings.value.screenshots && host.value
      ? loadCapture().then(code => code.captureShots(target, host.value!, accent.value)).catch((error) => {
          console.warn('[pintell] screenshot failed', error)
          return null
        })
      : Promise.resolve(null),
    editing: null,
  }
  draftText.value = ''
  nextTick(() => draftInput.value?.focus())
}

/** Where a comment's pin is on screen, scrolling to it when needed. Center of the window if its element is gone. */
function pinPoint(comment: PintellComment) {
  const target = findElement(comment.element)
  const read = () => {
    const rect = target!.getBoundingClientRect()
    return { x: rect.left + rect.width * comment.element.offsetX, y: rect.top + rect.height * comment.element.offsetY }
  }
  if (!target)
    return { x: window.innerWidth / 2, y: window.innerHeight / 2 }
  let point = read()
  if (point.x < 0 || point.y < 0 || point.x > window.innerWidth || point.y > window.innerHeight) {
    target.scrollIntoView({ block: 'center', inline: 'nearest', behavior: 'instant' })
    point = read()
    updatePins()
  }
  return { x: Math.min(Math.max(0, point.x), window.innerWidth), y: Math.min(Math.max(0, point.y), window.innerHeight) }
}

function hasUnsavedText() {
  return !!draft.value && draftText.value.trim() !== (draft.value.editing?.text ?? '')
}

/** True, with a message, when starting something else would throw away what the user typed. */
function keepUnsavedText() {
  if (!hasUnsavedText())
    return false
  flash('Save or cancel the comment you are writing first.')
  draftInput.value?.focus()
  return true
}

/**
 * Opens a comment that was not sent yet at its pin, so its text can be changed.
 */
function editComment(comment: PintellComment, text = comment.text) {
  if (comment.status !== 'draft')
    return
  if (draft.value?.editing?.id === comment.id) {
    draftInput.value?.focus()
    return
  }
  if (keepUnsavedText())
    return
  activeId.value = comment.id
  if (comment.path !== location.pathname) {
    // The page reloads: leave the edit where restoreDraft() picks it up.
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ path: comment.path, element: comment.element, text, editing: comment.id }))
    location.href = comment.url
    return
  }
  const resumePicking = picking.value || !!draft.value?.editing?.resumePicking
  stopPicking()
  const point = pinPoint(comment)
  draft.value = {
    ...draftSpot(point.x, point.y),
    element: comment.element,
    shots: Promise.resolve(null),
    editing: { id: comment.id, text: comment.text, resumePicking },
  }
  draftText.value = text
  nextTick(() => {
    const input = draftInput.value
    input?.focus()
    input?.setSelectionRange(text.length, text.length)
  })
}

function onItemClick(event: Event, comment: PintellComment) {
  if (!(event.target as HTMLElement).closest('button, img'))
    editComment(comment)
}

function endEdit() {
  const resume = draft.value?.editing?.resumePicking
  draft.value = null
  if (resume)
    startPicking()
}

function saveEdit(editing: NonNullable<Draft['editing']>) {
  const text = draftText.value.trim()
  if (text !== editing.text && sessionId.value) {
    bridge?.send({ type: 'update', sessionId: sessionId.value, id: editing.id, text })
    comments.value = comments.value.map(comment => comment.id === editing.id ? { ...comment, text } : comment)
  }
  listOpen.value = true
  endEdit()
}

const DRAFT_KEY = 'pintell:draft'
let draftRestored = false

watch([draft, draftText], ([current, text]) => {
  if (current)
    sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ path: location.pathname, element: current.element, text, editing: current.editing?.id }))
  else
    sessionStorage.removeItem(DRAFT_KEY)
})

function restoreDraft(attempt = 0) {
  let saved: { path: string, element: PintellElement, text: string, editing?: string } | null = null
  try {
    saved = JSON.parse(sessionStorage.getItem(DRAFT_KEY) ?? 'null')
  }
  catch {}
  if (!saved || saved.path !== location.pathname || draft.value)
    return
  if (saved.editing) {
    const comment = comments.value.find(item => item.id === saved.editing && item.status === 'draft')
    if (!comment) {
      sessionStorage.removeItem(DRAFT_KEY)
      return
    }
    // The page may still be rendering the element.
    if (!findElement(comment.element) && attempt < 10)
      setTimeout(() => restoreDraft(attempt + 1), 300)
    else
      editComment(comment, saved.text)
    return
  }
  const target = findElement(saved.element)
  if (!target) {
    if (attempt < 10)
      setTimeout(() => restoreDraft(attempt + 1), 300)
    return
  }
  target.scrollIntoView({ block: 'center' })
  const rect = target.getBoundingClientRect()
  stopPicking()
  startDraft(target, rect.left + rect.width * saved.element.offsetX, rect.top + rect.height * saved.element.offsetY)
  draftText.value = saved.text
}

function cancelDraft() {
  if (draft.value?.editing) {
    endEdit()
    return
  }
  draft.value = null
  startPicking()
}

async function saveDraft() {
  const current = draft.value
  if (!current || !draftText.value.trim() || !sessionId.value || saving.value)
    return
  if (current.editing) {
    saveEdit(current.editing)
    return
  }
  saving.value = true
  try {
    const shots = await current.shots
    bridge?.send({
      type: 'add',
      sessionId: sessionId.value,
      shots: shots ?? undefined,
      comment: {
        url: location.href,
        path: location.pathname,
        pageTitle: document.title,
        viewport: { width: window.innerWidth, height: window.innerHeight, dpr: window.devicePixelRatio || 1 },
        colorScheme: document.documentElement.classList.contains('dark') || matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light',
        element: current.element,
        text: draftText.value.trim(),
      },
    })
    draft.value = null
    listOpen.value = true
    startPicking()
  }
  finally {
    saving.value = false
  }
}

function remove(comment: PintellComment) {
  if (draft.value?.editing?.id === comment.id)
    endEdit()
  if (sessionId.value)
    bridge?.send({ type: 'delete', sessionId: sessionId.value, id: comment.id })
}

function send() {
  if (!sessionId.value || !drafts.value.length)
    return
  if (minimized.value)
    flash(drafts.value.length === 1 ? 'Sent 1 comment to Claude.' : `Sent ${drafts.value.length} comments to Claude.`)
  stopPicking()
  listOpen.value = false
  bridge?.send({ type: 'send', sessionId: sessionId.value, wake: true })
  // Right away, so a second click has nothing left to send. The bridge's answer replaces this.
  comments.value = comments.value.map(comment => comment.status === 'draft' ? { ...comment, status: 'sent' } : comment)
}

function togglePicking() {
  if (picking.value)
    stopPicking()
  else if (!keepUnsavedText())
    startPicking()
}

const toggleLabel = computed(() => picking.value ? 'Pause selecting (Esc)' : 'Select elements')
const noticeStyle = computed(() => {
  const at = iconAt.value
  const view = viewport.value
  const edge = iconSpot.value?.edge
  // Toward the middle of the window, so it never covers the buttons beside the icon.
  if (edge === 'left' || edge === 'right') {
    return {
      [edge]: `${(edge === 'left' ? at.x : view.width - at.x - ICON_SIZE) + ICON_SIZE + 12}px`,
      top: `${at.y + 6}px`,
    }
  }
  const x = Math.min(Math.max(16, at.x + ICON_SIZE / 2 - 160), Math.max(16, view.width - 336))
  return { left: `${x}px`, width: 'min(320px, calc(100vw - 32px))', textAlign: 'center' as const, ...(edge === 'top' ? { top: `${at.y + ICON_SIZE + 12}px` } : { bottom: `${view.height - at.y + 12}px` }) }
})

function setSetting(key: keyof PintellSettings, value: boolean) {
  settings.value = { ...settings.value, [key]: value }
  if (sessionId.value)
    bridge?.send({ type: 'settings', sessionId: sessionId.value, settings: { [key]: value } })
}

function locate(comment: PintellComment) {
  activeId.value = comment.id
  if (comment.path !== location.pathname) {
    location.href = comment.url
    return
  }
  findElement(comment.element)?.scrollIntoView({ behavior: 'smooth', block: 'center' })
}

let pinFrame = 0
let pinKey = ''

function measurePins() {
  pinFrame = 0
  if (!visible.value) {
    if (pins.value.length)
      pins.value = []
    pinKey = ''
    return
  }
  const next = comments.value.filter(comment => comment.path === location.pathname).flatMap((comment) => {
    const element = findElement(comment.element)
    if (!element)
      return []
    const rect = element.getBoundingClientRect()
    if (!rect.width && !rect.height)
      return []
    return [{
      comment,
      number: numbered.value.get(comment.id) ?? 0,
      x: Math.round(rect.left + rect.width * comment.element.offsetX),
      y: Math.round(rect.top + rect.height * comment.element.offsetY),
    }]
  })
  const key = next.map(pin => `${pin.comment.id}:${pin.comment.status}:${pin.number}:${pin.x}:${pin.y}`).join('|')
  if (key !== pinKey) {
    pinKey = key
    pins.value = next
  }
}

function updatePins() {
  if (!pinFrame)
    pinFrame = requestAnimationFrame(measurePins)
}

function onPinClick(pin: Pin) {
  activeId.value = pin.comment.id
  restore()
  listOpen.value = true
  nextTick(() => host.value?.shadowRoot?.querySelector(`[data-comment="${pin.comment.id}"]`)?.scrollIntoView({ block: 'nearest', behavior: 'smooth' }))
}

function onAltClick(event: MouseEvent) {
  if (props.config.shortcuts?.altClick === false || !event.altKey || picking.value || isOwn(event))
    return
  swallow(event)
  const target = targetAt(event.clientX, event.clientY)
  if (target && !keepUnsavedText())
    startDraft(target, event.clientX, event.clientY)
}

function onDockDown(event: PointerEvent) {
  if ((event.target as HTMLElement).closest('button, a, input, textarea'))
    return
  event.preventDefault()
  drag.active = true
  drag.moved = false
  drag.startX = event.clientX
  drag.startY = event.clientY
  const at = shownDock()
  drag.fromX = at.x
  drag.fromY = at.y
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
  document.documentElement.style.setProperty('user-select', 'none')
  document.documentElement.style.setProperty('-webkit-user-select', 'none')
}

function onDockMove(event: PointerEvent) {
  if (!drag.active)
    return
  // The release can happen where the page never hears of it.
  if (!event.buttons) {
    onDockCancel()
    return
  }
  const dx = event.clientX - drag.startX
  const dy = event.clientY - drag.startY
  if (!drag.moved && Math.hypot(dx, dy) < 4)
    return
  if (!drag.moved)
    stackEl.value?.classList.add('pt-stack-dragging')
  drag.moved = true
  dock.x = drag.fromX + dx
  dock.y = drag.fromY + dy
  willMinimize.value = shouldMinimize(dock, dockSize(), viewport.value, { x: event.clientX, y: event.clientY })
  applyDock()
}

function endDockDrag() {
  drag.active = false
  const moved = drag.moved
  drag.moved = false
  willMinimize.value = false
  stackEl.value?.classList.remove('pt-stack-dragging')
  document.documentElement.style.removeProperty('user-select')
  document.documentElement.style.removeProperty('-webkit-user-select')
  return moved
}

function onDockUp() {
  if (!drag.active)
    return
  const fold = willMinimize.value
  if (!endDockDrag())
    return
  if (fold)
    minimize(false)
  Object.assign(dock, clampPanel(dock, dockSize(), viewport.value))
  savePlacement()
  applyDock()
}

function onDockCancel() {
  if (!drag.active)
    return
  if (endDockDrag())
    Object.assign(dock, { x: drag.fromX, y: drag.fromY })
  applyDock()
}

/** Ends any drag and puts things back. True when there was one. */
function cancelDrag() {
  const active = drag.active || iconDrag.active
  onDockCancel()
  iconDrag.active = false
  iconDragging.value = null
  return active
}

const iconDrag = { active: false, moved: false, startX: 0, startY: 0, fromX: 0, fromY: 0 }

function onIconDown(event: PointerEvent) {
  if (event.button !== 0)
    return
  Object.assign(iconDrag, { active: true, moved: false, startX: event.clientX, startY: event.clientY, fromX: iconAt.value.x, fromY: iconAt.value.y })
  ;(event.currentTarget as HTMLElement).setPointerCapture(event.pointerId)
}

function onIconMove(event: PointerEvent) {
  if (!iconDrag.active)
    return
  if (!event.buttons) {
    cancelDrag()
    return
  }
  const dx = event.clientX - iconDrag.startX
  const dy = event.clientY - iconDrag.startY
  if (!iconDrag.moved && Math.hypot(dx, dy) < 4)
    return
  iconDrag.moved = true
  iconDragging.value = {
    x: Math.min(Math.max(0, iconDrag.fromX + dx), viewport.value.width - ICON_SIZE),
    y: Math.min(Math.max(0, iconDrag.fromY + dy), viewport.value.height - ICON_SIZE),
  }
}

function onIconUp() {
  iconDrag.active = false
  if (!iconDragging.value)
    return
  iconSpot.value = nearestSpot({ x: iconDragging.value.x + ICON_SIZE / 2, y: iconDragging.value.y + ICON_SIZE / 2 }, viewport.value)
  iconDragging.value = null
  autoMinimized = false
  savePlacement()
  applyDock()
}

function onIconClick(event: MouseEvent) {
  // A drag ends with a click too. Keyboard clicks have no detail.
  if (event.detail && iconDrag.moved)
    return
  restore()
}

function overlaps(a: DOMRect, b: DOMRect) {
  return a.left < b.right && a.right > b.left && a.top < b.bottom && a.bottom > b.top
}

function avoidDraft() {
  const value = draft.value
  if (!value || minimized.value || !draftEl.value || !stackEl.value)
    return
  const gap = 8
  const card = new DOMRect(value.x - gap, value.y - gap, draftEl.value.offsetWidth + gap * 2, draftEl.value.offsetHeight + gap * 2)
  // Laid-out position, not getBoundingClientRect: the panel may still be animating.
  const at = shownDock()
  const size = stackSize()
  const box = new DOMRect((viewport.value.width - size.width) / 2 + at.x, viewport.value.height - EDGE_GAP - size.height + at.y, size.width, size.height)
  const panels = ([...stackEl.value.children] as HTMLElement[]).map(child => new DOMRect(box.x + child.offsetLeft, box.y + child.offsetTop, child.offsetWidth, child.offsetHeight))
  if (!panels.some(panel => overlaps(card, panel)))
    return
  menuOpen.value = false
  settingsOpen.value = false
  const top = Math.min(box.bottom - MINI_HEIGHT, viewport.value.height - MINI_HEIGHT - 16)
  const right = new DOMRect(box.right - MINI_WIDTH, top, MINI_WIDTH, MINI_HEIGHT)
  const left = new DOMRect(box.left, top, MINI_WIDTH, MINI_HEIGHT)
  const side = !overlaps(card, right) || overlaps(card, left) ? 'right' : 'left'
  const spot = side === 'right' ? right : left
  mini.value = { x: side === 'right' ? viewport.value.width - box.right : box.left, y: spot.y, side }
  stackEl.value.style.setProperty('--fly-x', '0px')
  stackEl.value.style.setProperty('--fly-y', `${spot.bottom - box.bottom}px`)
  stackEl.value.style.setProperty('--fly-origin', side === 'right' ? '100% 100%' : '0% 100%')
  stackHidden.value = true
}

watch(draft, (value) => {
  if (value)
    nextTick(avoidDraft)
  else
    stackHidden.value = false
})

let stopShortcuts: (() => void) | undefined
let pinTimer: ReturnType<typeof setInterval> | undefined

onMounted(() => {
  const rootNode = rootEl.value?.getRootNode()
  host.value = rootNode instanceof ShadowRoot ? rootNode.host as HTMLElement : null
  bridge = connectBridge({
    port: props.config.port,
    token: props.config.token,
    root: props.config.root,
    onMessage: onBridgeMessage,
    onStatus: value => (connected.value = value),
    onOpen: () => sessionId.value ? { type: 'subscribe', sessionId: sessionId.value } : null,
  })
  stopShortcuts = listenShortcuts(props.config.shortcuts ?? {}, {
    toggle,
    escape: () => {
      if (cancelDrag())
        return
      if (menuOpen.value || settingsOpen.value) {
        menuOpen.value = false
        settingsOpen.value = false
      }
      else if (draft.value)
        cancelDraft()
      else if (picking.value)
        stopPicking()
      else if (visible.value)
        close()
    },
  })
  window.addEventListener('click', onAltClick, true)
  window.addEventListener('scroll', updatePins, { passive: true, capture: true })
  window.addEventListener('resize', onResize)
  pinTimer = setInterval(updatePins, 500)
  ;(window as any).pintell = { open, close, toggle }
  if (props.config.open)
    open()
})

onBeforeUnmount(() => {
  cancelDrag()
  stopPicking()
  stopShortcuts?.()
  bridge?.close()
  clearInterval(pinTimer)
  cancelAnimationFrame(pinFrame)
  window.removeEventListener('click', onAltClick, true)
  window.removeEventListener('scroll', updatePins, { capture: true })
  window.removeEventListener('resize', onResize)
  stackObserver?.disconnect()
  delete (window as any).pintell
})

watch([visible, comments], () => nextTick(updatePins))

watch(topPanel, value => nextTick(() => {
  if (value)
    measureSlot()
  else {
    slotObserver?.disconnect()
    slotSize.value = null
    slotReady.value = false
  }
}), { flush: 'post' })

watch(slotEl, element => element && nextTick(measureSlot))

onBeforeUnmount(() => slotObserver?.disconnect())
</script>

<template>
  <div
    ref="rootEl"
    class="pt"
    :style="{ '--accent': accent, '--paper': paper }"
  >
    <Transition name="pt-fade">
      <div
        v-if="picking && hover"
        class="pt-outline"
        :style="{ left: `${hover.rect.left}px`, top: `${hover.rect.top}px`, width: `${hover.rect.width}px`, height: `${hover.rect.height}px` }"
      >
        <span
          class="pt-outline-label"
          :class="{ 'pt-outline-label-inside': hover.rect.top < 40 }"
        >{{ hover.label }}<span class="pt-faint">{{ Math.round(hover.rect.width) }} × {{ Math.round(hover.rect.height) }}</span></span>
      </div>
    </Transition>

    <TransitionGroup
      v-if="visible"
      name="pt-pop"
    >
      <button
        v-for="pin in pins"
        :key="pin.comment.id"
        type="button"
        class="pt-pin"
        :class="{ 'pt-pin-done': pin.comment.status === 'done', 'pt-pin-active': activeId === pin.comment.id }"
        :style="{ left: `${pin.x}px`, top: `${pin.y}px` }"
        :title="pin.comment.text"
        @click="onPinClick(pin)"
      >
        <img
          :src="pinImage"
          alt=""
          class="pt-pin-image"
          draggable="false"
        >
        <span class="pt-pin-number">{{ pin.number }}</span>
      </button>
    </TransitionGroup>

    <Transition name="pt-icon">
      <div
        v-if="visible && minimized"
        class="pt-fold"
        :class="[`pt-fold-${iconSpot?.edge}`, { 'pt-icon-dragging': iconDragging }]"
        :style="{ left: `${iconAt.x}px`, top: `${iconAt.y}px` }"
      >
        <button
          v-if="!draft && !iconDragging"
          type="button"
          class="pt-toggle pt-fold-toggle"
          :class="{ 'pt-toggle-on': picking }"
          :disabled="!session && !picking"
          :title="toggleLabel"
          :aria-label="toggleLabel"
          @click="togglePicking"
        >
          <svg
          v-if="picking"
          viewBox="0 0 24 24"
          width="14"
          height="14"
          fill="currentColor"
          ><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
          <svg
          v-else
          viewBox="0 0 24 24"
          width="16"
          height="16"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
          ><path d="m5 5 5.5 14 2.2-6.3L19 10.5z" /></svg>
        </button>
        <button
          type="button"
          class="pt-icon"
          :aria-label="drafts.length ? `Open Pintell, ${drafts.length} not sent` : 'Open Pintell'"
          title="Click to open Pintell, drag to move"
          @pointerdown="onIconDown"
          @pointermove="onIconMove"
          @pointerup="onIconUp"
          @pointercancel="cancelDrag"
          @click="onIconClick"
        >
          <img
            :src="pinImage"
            alt=""
            class="pt-mark"
            :class="`pt-mark-${connected && session ? phase : 'off'}`"
            draggable="false"
          >
          <span
            v-if="drafts.length"
            class="pt-icon-badge"
          >{{ drafts.length }}</span>
        </button>
        <button
          v-if="!draft && drafts.length && !iconDragging"
          type="button"
          class="pt-fold-send"
          :disabled="!session || !connected"
          :aria-label="`Send ${drafts.length} to Claude`"
          title="Send to Claude"
          @click="send"
        >
          <svg
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          ><path d="M12 19V5M6 11l6-6 6 6" /></svg>
          <span class="pt-fold-send-label">Send</span>
        </button>
      </div>
    </Transition>

    <Transition name="pt-fade">
      <p
        v-if="visible && minimized && notice"
        class="pt-notice pt-icon-notice"
        role="status"
        :style="noticeStyle"
      >
        {{ notice }}
      </p>
    </Transition>

    <Transition name="pt-pop-in">
      <form
        v-if="draft"
        ref="draftEl"
        class="pt-draft"
        :style="{ left: `${draft.x}px`, top: `${draft.y}px`, transformOrigin: `${draft.originX}px ${draft.originY}px` }"
        @submit.prevent="saveDraft"
      >
        <div class="pt-draft-target">
          <span class="pt-dot" />
          <span class="pt-draft-where">
            <span
              class="pt-draft-name pt-truncate"
              :title="elementLabel(draft.element)"
            >{{ elementLabel(draft.element) }}</span>
            <span
              v-if="draft.element.source"
              class="pt-draft-path"
              :title="draft.element.source"
            >{{ draft.element.source }}</span>
          </span>
        </div>
        <textarea
          ref="draftInput"
          v-model="draftText"
          rows="3"
          placeholder="What should Claude change here?"
          @keydown.meta.enter.prevent="saveDraft"
          @keydown.ctrl.enter.prevent="saveDraft"
          @keydown.stop
        />
        <p
          v-if="notice && stackHidden"
          class="pt-draft-notice"
          role="alert"
        >
          {{ notice }}
        </p>
        <div class="pt-draft-footer">
          <button
            type="button"
            class="pt-link"
            @click="cancelDraft"
          >
            Cancel
          </button>
          <button
            type="submit"
            class="pt-button pt-button-ink"
            :disabled="!draftText.trim() || !sessionId || saving"
          >
            {{ draft.editing ? 'Save' : 'Add comment' }}
            <span class="pt-button-keys">⌘↵</span>
          </button>
        </div>
      </form>
    </Transition>

    <Transition name="pt-mini">
      <button
        v-if="visible && stackHidden && !minimized"
        type="button"
        class="pt-mini"
        :class="`pt-mini-${mini.side}`"
        :style="{ [mini.side]: `${mini.x}px`, top: `${mini.y}px` }"
        title="Show Pintell"
        @click="stackHidden = false"
      >
        <strong>Pintell</strong>
        <span>{{ drafts.length ? `${drafts.length} ready` : 'writing' }}</span>
      </button>
    </Transition>

    <Transition name="pt-rise">
      <div
        v-if="visible"
        ref="stackEl"
        class="pt-stack"
        :class="{ 'pt-stack-hidden': stackHidden || minimized, 'pt-stack-folding': willMinimize }"
        :inert="minimized"
      >
        <Transition name="pt-rise">
          <div
            v-if="topPanel"
            ref="slotEl"
            class="pt-slot"
            :class="{ 'pt-slot-pill': topPanel === 'reopen', 'pt-slot-ready': slotReady }"
            :style="slotSize ? { width: `${slotSize.w}px`, height: `${slotSize.h}px` } : undefined"
          >
            <Transition
              name="pt-morph"
              @after-enter="measureSlot"
              @enter="measureSlot"
            >
          <button
            v-if="topPanel === 'reopen'"
            key="reopen"
            type="button"
            class="pt-reopen"
            data-panel="reopen"
            title="Show comments"
            @click="listOpen = true"
          >
            <span>{{ comments.length }} {{ comments.length === 1 ? 'comment' : 'comments' }}</span>
            <span
              v-if="repliesCount"
              class="pt-reopen-replies"
            >{{ repliesCount }} {{ repliesCount === 1 ? 'reply' : 'replies' }}</span>
          </button>
          <section
            v-else-if="topPanel === 'list'"
            key="list"
            class="pt-list-card pt-wide"
            data-panel="list"
          >
            <header class="pt-list-header">
              <span>Comments <span class="pt-faint">{{ comments.length }}</span></span>
              <span class="pt-list-actions">
                <button
                  type="button"
                  class="pt-add"
                  :class="{ 'pt-add-on': picking }"
                  :disabled="!session"
                  :title="picking ? 'Pause selecting' : 'Add a comment'"
                  @click="togglePicking"
                >
                  <span
                    v-if="picking"
                    class="pt-add-dot"
                  />
                  <svg
                    v-else
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  ><path d="M12 5v14M5 12h14" /></svg>
                  <span
                    v-if="picking"
                    class="pt-add-label"
                  ><span class="pt-add-idle">Selecting</span><span class="pt-add-hover">Pause</span></span>
                  <span v-else>Add</span>
                </button>
                <button
                  type="button"
                  class="pt-link"
                  @click="listOpen = false"
                >
                  Hide
                </button>
              </span>
            </header>
            <TransitionGroup
              tag="ol"
              name="pt-item"
              class="pt-list"
            >
              <li
                v-for="(comment, index) in newestFirst"
                :key="comment.id"
                :data-comment="comment.id"
                class="pt-item"
                :class="{ 'pt-item-active': activeId === comment.id, 'pt-item-done': comment.status === 'done', 'pt-item-draft': comment.status === 'draft' }"
                :style="{ '--i': index }"
                @click="onItemClick($event, comment)"
              >
                <button
                  type="button"
                  class="pt-number"
                  title="Show on page"
                  @click="locate(comment)"
                >
                  {{ numbered.get(comment.id) }}
                </button>
                <div
                  class="pt-item-body"
                  :role="comment.status === 'draft' ? 'button' : undefined"
                  :tabindex="comment.status === 'draft' ? 0 : undefined"
                  :title="comment.status === 'draft' ? 'Edit comment' : undefined"
                  @keydown.enter.self.prevent="editComment(comment)"
                  @keydown.space.self.prevent="editComment(comment)"
                >
                  <p class="pt-item-text">
                    {{ comment.text }}
                  </p>
                  <p class="pt-item-meta">
                    <span
                      class="pt-status"
                      :class="`pt-status-${comment.status}`"
                    >{{ STATUS[comment.status] }}</span>
                    <span
                      v-if="comment.status === 'draft'"
                      class="pt-item-edit"
                    >Edit</span>
                    <span class="pt-truncate">{{ comment.element.source ?? elementLabel(comment.element) }}</span>
                  </p>
                  <p
                    v-if="comment.reply"
                    class="pt-reply"
                  >
                    {{ comment.reply }}
                  </p>
                </div>
                <img
                  v-if="shotUrl(comment, 'element')"
                  :src="shotUrl(comment, 'element')!"
                  class="pt-thumb"
                  alt=""
                  title="Open the screenshot"
                  @click="openShot(comment)"
                >
                <button
                  type="button"
                  class="pt-remove"
                  title="Delete comment and screenshots"
                  @click="remove(comment)"
                >
                  <svg
                    viewBox="0 0 24 24"
                    width="14"
                    height="14"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2"
                    stroke-linecap="round"
                  ><path d="M6 6l12 12M18 6 6 18" /></svg>
                </button>
              </li>
            </TransitionGroup>
          </section>
          <section
            v-else-if="topPanel === 'menu'"
            key="menu"
            class="pt-menu pt-wide"
            data-panel="menu"
          >
            <p class="pt-menu-title">
              Send comments to
            </p>
            <button
              v-for="item in sessions"
              :key="item.id"
              type="button"
              class="pt-menu-item"
              :class="{ 'pt-menu-item-on': item.id === sessionId }"
              @click="selectSession(item.id)"
            >
              <span class="pt-menu-item-title">
                <span class="pt-truncate">{{ sessionName(item) }}</span>
                <span
                  v-if="item.channel"
                  class="pt-badge"
                >Starts right away</span>
              </span>
              <span class="pt-faint pt-truncate">{{ folderName(item.cwd) }} · started {{ clock(item.startedAt) }} · active {{ ago(item.lastActive) }} · {{ item.id.slice(0, 8) }}</span>
              <svg
                v-if="item.id === sessionId"
                class="pt-menu-check"
                viewBox="0 0 24 24"
                width="16"
                height="16"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              ><path d="m5 12 5 5L20 7" /></svg>
            </button>
            <p
              v-if="!sessions.length"
              class="pt-faint pt-menu-empty"
            >
              No Claude Code session with the Pintell plugin is running.
            </p>
          </section>
          <section
            v-else-if="topPanel === 'settings'"
            key="settings"
            class="pt-menu pt-wide"
            data-panel="settings"
          >
            <p class="pt-menu-title">
              Settings
            </p>
            <label class="pt-setting">
              <span>Delete comments when the session ends</span>
              <input
                type="checkbox"
                class="pt-switch"
                :checked="settings.deleteOnSessionEnd"
                @change="setSetting('deleteOnSessionEnd', ($event.target as HTMLInputElement).checked)"
              >
            </label>
            <label class="pt-setting">
              <span>Take screenshots</span>
              <input
                type="checkbox"
                class="pt-switch"
                :checked="settings.screenshots"
                @change="setSetting('screenshots', ($event.target as HTMLInputElement).checked)"
              >
            </label>
            <div class="pt-start">
              <p class="pt-start-title">
                <span
                  class="pt-start-dot"
                  :class="{ 'pt-start-dot-on': session?.channel }"
                />
                {{ session?.channel ? 'Claude starts right away' : 'Claude may ask before starting' }}
              </p>
              <p class="pt-start-text">
                {{ session?.channel
                  ? 'This session uses the Pintell channel, so your comments never need approval in the terminal.'
                  : 'If this session bypasses permissions, Claude Code asks you to approve each message. Start Claude with the Pintell channel to skip that.' }}
              </p>
              <button
                v-if="!session?.channel"
                type="button"
                class="pt-command"
                title="Copy command"
                @click="copyCommand"
              >
                <code class="pt-truncate">{{ CHANNEL_COMMAND }}</code>
                <span class="pt-command-copy">{{ copied ? 'Copied' : 'Copy' }}</span>
              </button>
            </div>
            <p class="pt-shortcuts">
              <span><kbd
                v-for="key in toggleKeys"
                :key="key"
              >{{ key }}</kbd> show or hide</span>
              <span><kbd
                v-for="key in altClickKeys"
                :key="key"
              >{{ key }}</kbd> comment right away</span>
            </p>
          </section>
            </Transition>
          </div>
        </Transition>

        <Transition name="pt-rise">
          <p
            v-if="notice"
            class="pt-notice"
          >
            {{ notice }}
          </p>
        </Transition>

        <section
          class="pt-dock"
          @pointerdown="onDockDown"
          @pointermove="onDockMove"
          @pointerup="onDockUp"
          @pointercancel="onDockCancel"
        >
          <span
            class="pt-grip"
            title="Drag to move"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 8 14"
              width="8"
              height="14"
              fill="currentColor"
            ><circle
              cx="2"
              cy="2"
              r="1.25"
            /><circle
              cx="6"
              cy="2"
              r="1.25"
            /><circle
              cx="2"
              cy="7"
              r="1.25"
            /><circle
              cx="6"
              cy="7"
              r="1.25"
            /><circle
              cx="2"
              cy="12"
              r="1.25"
            /><circle
              cx="6"
              cy="12"
              r="1.25"
            /></svg>
          </span>
          <img
            :src="pinImage"
            alt=""
            class="pt-mark"
            :class="`pt-mark-${connected && session ? phase : 'off'}`"
            draggable="false"
          >
          <button
            v-if="!draft"
            type="button"
            class="pt-toggle pt-dock-toggle"
            :class="{ 'pt-toggle-on': picking }"
            :disabled="!session && !picking"
            :title="toggleLabel"
            :aria-label="toggleLabel"
            @click="togglePicking"
          >
            <svg
            v-if="picking"
            viewBox="0 0 24 24"
            width="14"
            height="14"
            fill="currentColor"
            ><rect x="6" y="5" width="4" height="14" rx="1" /><rect x="14" y="5" width="4" height="14" rx="1" /></svg>
            <svg
            v-else
            viewBox="0 0 24 24"
            width="16"
            height="16"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
            ><path d="m5 5 5.5 14 2.2-6.3L19 10.5z" /></svg>
          </button>
          <div class="pt-copy">
            <Transition
              name="pt-swap"
              mode="out-in"
            >
              <p
                :key="title"
                class="pt-title"
                :title="phase === 'waiting' ? 'Sent. Claude reads your comments with your next message in the terminal.' : title"
              >
                {{ title }}
              </p>
            </Transition>
            <div class="pt-sub">
              <Transition
                name="pt-swap"
                mode="out-in"
              >
                <span
                  v-if="subtitle"
                  :key="subtitle"
                  class="pt-truncate"
                >{{ subtitle }}</span>
                <span
                  v-else
                  key="session"
                  class="pt-sub-line"
                >
                  <button
                    type="button"
                    class="pt-select"
                    :class="{ 'pt-select-on': menuOpen }"
                    title="Choose the Claude Code session"
                    @click="toggleMenu"
                  >
                    <span class="pt-truncate">{{ sessionName(session!) }}</span>
                    <svg
                      viewBox="0 0 24 24"
                      width="12"
                      height="12"
                      fill="none"
                      stroke="currentColor"
                      stroke-width="2.25"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ><path d="m7 10 5 5 5-5" /></svg>
                  </button>

                </span>
              </Transition>
            </div>
          </div>
          <Transition
            name="pt-swap"
            mode="out-in"
          >
            <span
              v-if="draft || (picking && !drafts.length)"
              key="none"
            />
            <button
              v-else-if="drafts.length"
              key="send"
              type="button"
              class="pt-button pt-button-ink pt-cta"
              :disabled="!session"
              @click="send"
            >
              <!-- One flex item, so the space before "to" survives. -->
              <span>Send<span class="pt-cta-more"> to Claude</span></span>
            </button>
            <button
              v-else
              key="select"
              type="button"
              class="pt-button pt-button-quiet pt-cta"
              :disabled="!session"
              @click="startPicking"
            >
              Select element
            </button>
          </Transition>
          <button
            type="button"
            class="pt-close"
            :class="{ 'pt-close-on': settingsOpen }"
            title="Settings"
            @click="toggleSettings"
          >
            <svg
              viewBox="0 0 24 24"
              width="16"
              height="16"
              fill="none"
              stroke="currentColor"
              stroke-width="1.75"
              stroke-linecap="round"
            ><path d="M4 7h9M17 7h3M4 17h3M11 17h9" /><circle
              cx="15"
              cy="7"
              r="2"
            /><circle
              cx="9"
              cy="17"
              r="2"
            /></svg>
          </button>
          <button
            type="button"
            class="pt-close"
            :title="`Close · ${toggleKeys.join(' ')}`"
            @click="close"
          >
            <svg
              viewBox="0 0 24 24"
              width="14"
              height="14"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
            ><path d="M6 6l12 12M18 6 6 18" /></svg>
          </button>
        </section>
      </div>
    </Transition>
  </div>
</template>

<style>
:host {
  all: initial;
  position: fixed;
  inset: 0;
  z-index: 2147483000;
  pointer-events: none;
  font-family: 'Helvetica Neue', Helvetica, Arial, sans-serif;
  font-size: 14px;
  line-height: 20px;
  color: #1a1a1a;
  -webkit-font-smoothing: antialiased;
  font-feature-settings: 'tnum' 1;
}

* {
  box-sizing: border-box;
}

p {
  margin: 0;
}

button {
  font: inherit;
  color: inherit;
  background: none;
  border: 0;
  padding: 0;
  cursor: pointer;
}

button:disabled {
  cursor: default;
  opacity: 0.4;
}

kbd {
  display: inline-grid;
  place-items: center;
  min-width: 20px;
  height: 20px;
  margin-right: 2px;
  padding: 0 4px;
  border: 1px solid var(--line);
  border-radius: 6px;
  background: var(--paper);
  color: var(--ink);
  font: 500 11px/1 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

.pt {
  --ink: #1a1a1a;
  --muted: #6e6e6e;
  --faint: #a3a3a3;
  --subtle: #f5f5f5;
  --line: #efebe4;
  --tint: color-mix(in srgb, var(--accent) 8%, transparent);
  --ease: cubic-bezier(0.16, 1, 0.3, 1);
  --spring: cubic-bezier(0.34, 1.56, 0.64, 1);
  --float: 0 1px 2px rgba(26, 26, 26, 0.04), 0 16px 48px -16px rgba(26, 26, 26, 0.24);
}

.pt-faint {
  color: var(--faint);
}

.pt-mono {
  font-family: ui-monospace, SFMono-Regular, Menlo, monospace;
  font-size: 12px;
}

.pt-truncate {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pt-outline {
  position: fixed;
  border: 1.5px solid var(--accent);
  border-radius: 6px;
  background: var(--tint);
  transition: left 160ms var(--ease), top 160ms var(--ease), width 160ms var(--ease), height 160ms var(--ease);
}

.pt-outline-label {
  position: absolute;
  left: -1.5px;
  bottom: calc(100% + 8px);
  display: inline-flex;
  gap: 8px;
  padding: 4px 8px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--paper);
  color: var(--ink);
  font-size: 12px;
  line-height: 16px;
  white-space: nowrap;
  box-shadow: var(--float);
}

.pt-outline-label-inside {
  bottom: auto;
  top: 8px;
  left: 8px;
}

.pt-pin {
  user-select: none;
  -webkit-user-select: none;
  position: fixed;
  pointer-events: auto;
  width: 24px;
  height: 56px;
  translate: -48% -100%;
  transform-origin: 48% 100%;
  transition: scale 280ms var(--spring), filter 240ms var(--ease), opacity 240ms var(--ease);
}

.pt-pin-image {
  display: block;
  width: 100%;
  height: 100%;
  filter: drop-shadow(0 6px 4px rgba(26, 26, 26, 0.22));
  user-select: none;
}

.pt-pin-number {
  position: absolute;
  top: 0;
  left: 0;
  display: grid;
  place-items: center;
  width: 24px;
  height: 24px;
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  text-shadow: 0 1px 2px rgba(120, 10, 0, 0.6);
}

.pt-pin:hover,
.pt-pin-active {
  scale: 1.14;
}

.pt-pin-done {
  filter: grayscale(1);
  opacity: 0.56;
}

.pt-draft,
.pt-dock,
.pt-slot,
.pt-notice {
  pointer-events: auto;
  border: 1px solid var(--line);
  background: var(--paper);
  box-shadow: var(--float);
}

.pt-draft {
  position: fixed;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 320px;
  padding: 16px;
  border-radius: 20px;
}

.pt-draft-target {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  min-width: 0;
  color: var(--muted);
  font-size: 12px;
}

.pt-draft-target .pt-dot {
  margin-top: 6px;
}

.pt-draft-where {
  display: flex;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.pt-draft-name {
  color: var(--ink);
  font-size: 13px;
  font-weight: 500;
  line-height: 18px;
}

.pt-draft-path {
  display: -webkit-box;
  overflow: hidden;
  color: var(--faint);
  font: 11px/16px ui-monospace, SFMono-Regular, Menlo, monospace;
  overflow-wrap: anywhere;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 2;
}

.pt-dot {
  flex: none;
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--accent);
}

textarea {
  width: 100%;
  min-height: 72px;
  resize: none;
  padding: 8px 0;
  border: 0;
  outline: none;
  background: transparent;
  color: var(--ink);
  font: 16px/24px 'Helvetica Neue', Helvetica, Arial, sans-serif;
}

textarea::placeholder {
  color: var(--faint);
}

.pt-draft-notice {
  color: var(--accent);
  font-size: 12px;
}

.pt-draft-footer {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
}

.pt-button-keys {
  margin-left: 8px;
  color: rgba(255, 255, 255, 0.56);
  font-size: 12px;
}

.pt-hint {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  color: var(--faint);
  font-size: 12px;
  white-space: nowrap;
}

.pt-button {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  height: 32px;
  padding: 0 16px;
  border-radius: 999px;
  font-weight: 500;
  white-space: nowrap;
  transition: background 200ms var(--ease), scale 200ms var(--ease), box-shadow 200ms var(--ease);
}

.pt-button:active:not(:disabled) {
  scale: 0.96;
}

.pt-button-ink {
  background: var(--ink);
  color: #fff;
}

.pt-button-ink:hover:not(:disabled) {
  box-shadow: 0 6px 16px -6px rgba(26, 26, 26, 0.5);
}

.pt-button-quiet {
  background: var(--subtle);
  color: var(--ink);
}

.pt-button-quiet:hover:not(:disabled) {
  background: #ededed;
}

.pt-stack {
  position: fixed;
  left: 50%;
  bottom: 24px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 560px;
  max-width: calc(100vw - 32px);
}

.pt-dock {
  display: flex;
  align-items: center;
  gap: 16px;
  padding: 16px 16px 16px 24px;
  border-radius: 24px;
  cursor: grab;
  touch-action: none;
}

.pt-stack {
  transition: transform 420ms var(--ease), opacity 360ms var(--ease), translate 520ms var(--ease), scale 520ms var(--ease), filter 360ms var(--ease);
  user-select: none;
  -webkit-user-select: none;
}

.pt-stack-hidden {
  opacity: 0;
  translate: var(--fly-x, 0) var(--fly-y, 24px);
  scale: 0.24;
  filter: blur(6px);
  transform-origin: var(--fly-origin, 100% 100%);
  pointer-events: none !important;
}

.pt-mini {
  position: fixed;
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--paper);
  box-shadow: var(--float);
  color: var(--muted);
  font-size: 13px;
  user-select: none;
  -webkit-user-select: none;
}

.pt-mini strong {
  color: var(--ink);
  font-weight: 500;
}

.pt-mini-enter-active {
  transition: opacity 240ms var(--ease) 160ms, scale 520ms var(--spring) 160ms;
}

.pt-mini-leave-active {
  transition: opacity 160ms var(--ease), scale 200ms var(--ease);
}

.pt-mini-right {
  transform-origin: 100% 50%;
}

.pt-mini-left {
  transform-origin: 0% 50%;
}

.pt-mini-enter-from,
.pt-mini-leave-to {
  opacity: 0;
  scale: 0.6;
}

.pt-stack-hidden > * {
  pointer-events: none !important;
}

.pt-stack-dragging,
.pt-stack-dragging .pt-dock {
  cursor: grabbing;
}

.pt-stack-dragging {
  transition: opacity 200ms var(--ease);
}

.pt-stack-folding {
  opacity: 0.56;
}

.pt-fold {
  position: fixed;
  width: 48px;
  height: 48px;
  transition: left 420ms var(--ease), top 420ms var(--ease);
}

.pt-icon {
  pointer-events: auto;
  position: relative;
  display: grid;
  place-items: center;
  width: 48px;
  height: 48px;
  border: 1px solid var(--line);
  border-radius: 16px;
  background: var(--paper);
  box-shadow: var(--float);
  cursor: grab;
  touch-action: none;
  user-select: none;
  -webkit-user-select: none;
}

.pt-icon-dragging .pt-icon {
  cursor: grabbing;
}

/* Selecting is light and round, sending is dark: they also never share a side. */
.pt-toggle {
  pointer-events: auto;
  display: grid;
  flex: none;
  place-items: center;
  width: 36px;
  height: 36px;
  border: 1px solid var(--line);
  border-radius: 999px;
  background: var(--paper);
  color: var(--muted);
  transition: background 200ms var(--ease), color 200ms var(--ease);
}

.pt-toggle:hover:not(:disabled) {
  background: var(--subtle);
  color: var(--ink);
}

.pt-toggle-on {
  border-color: transparent;
  background: var(--tint);
  color: var(--accent);
}

.pt-toggle-on:hover:not(:disabled) {
  background: color-mix(in srgb, var(--accent) 16%, transparent);
  color: var(--accent);
}

.pt-toggle:focus-visible,
.pt-fold-send:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.pt-fold-toggle {
  position: absolute;
  top: 6px;
  right: calc(100% + 16px);
  background: var(--paper);
  box-shadow: var(--float);
}

.pt-fold-toggle.pt-toggle-on,
.pt-fold-toggle.pt-toggle-on:hover {
  background: color-mix(in srgb, var(--accent) 8%, var(--paper));
}

.pt-fold-send {
  pointer-events: auto;
  position: absolute;
  top: 6px;
  left: calc(100% + 16px);
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 4px;
  width: 84px;
  height: 36px;
  border-radius: 999px;
  background: var(--ink);
  color: #fff;
  font-size: 13px;
  font-weight: 500;
  box-shadow: var(--float);
}

.pt-fold-send:hover:not(:disabled) {
  background: #000;
}

.pt-fold-left .pt-fold-toggle,
.pt-fold-right .pt-fold-toggle {
  top: auto;
  right: 6px;
  bottom: calc(100% + 16px);
}

.pt-fold-left .pt-fold-send,
.pt-fold-right .pt-fold-send {
  top: calc(100% + 16px);
  left: 6px;
  width: 36px;
}

.pt-fold-left .pt-fold-send-label,
.pt-fold-right .pt-fold-send-label {
  display: none;
}

.pt-icon:focus-visible {
  outline: 2px solid var(--accent);
  outline-offset: 2px;
}

.pt-icon-dragging {
  cursor: grabbing;
  transition: none;
}

.pt-icon-badge {
  position: absolute;
  top: -6px;
  right: -6px;
  min-width: 20px;
  padding: 0 4px;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
  font-size: 11px;
  font-weight: 700;
  line-height: 20px;
  text-align: center;
}

.pt-icon-notice {
  position: fixed;
  max-width: min(320px, calc(100vw - 88px));
}

.pt-icon-enter-active {
  transition: opacity 240ms var(--ease) 120ms, scale 520ms var(--spring) 120ms;
}

.pt-icon-leave-active {
  transition: opacity 160ms var(--ease), scale 200ms var(--ease);
}

.pt-icon-enter-from,
.pt-icon-leave-to {
  opacity: 0;
  scale: 0.6;
}

.pt-grip {
  display: grid;
  flex: none;
  place-items: center;
  width: 16px;
  height: 32px;
  margin: 0 -8px 0 -12px;
  border-radius: 8px;
  color: var(--faint);
  transition: color 200ms var(--ease), background 200ms var(--ease);
}

.pt-dock:hover .pt-grip {
  color: var(--muted);
  background: var(--subtle);
}

.pt-reopen {
  pointer-events: auto;
  display: flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  padding: 0 16px;
  font-weight: 500;
  white-space: nowrap;
  user-select: none;
  -webkit-user-select: none;
}

.pt-reopen:hover {
  background: var(--subtle);
}

.pt-reopen-replies {
  padding: 0 8px;
  border-radius: 999px;
  background: var(--tint);
  color: var(--accent);
  font-size: 12px;
  line-height: 20px;
}

.pt-mark {
  flex: none;
  width: 14px;
  height: 34px;
  transform-origin: 48% 100%;
  filter: drop-shadow(0 3px 2px rgba(26, 26, 26, 0.18));
  transition: filter 240ms var(--ease), opacity 240ms var(--ease);
  user-select: none;
}

.pt-mark-picking,
.pt-mark-working {
  animation: pt-sway 2.4s var(--ease) infinite;
}

.pt-mark-off {
  filter: grayscale(1);
  opacity: 0.4;
}

.pt-copy {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 2px;
  min-width: 0;
}

.pt-title {
  overflow: hidden;
  font-size: 15px;
  font-weight: 700;
  line-height: 20px;
  letter-spacing: -0.01em;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.pt-sub {
  display: flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  color: var(--muted);
  font-size: 13px;
  white-space: nowrap;
}

.pt-sub-line {
  display: flex;
  gap: 16px;
  min-width: 0;
}

.pt-select {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  min-width: 0;
  height: 24px;
  margin-left: -8px;
  padding: 0 8px;
  border-radius: 8px;
  color: var(--muted);
  font-size: 13px;
  transition: background 200ms var(--ease), color 200ms var(--ease);
}

.pt-select svg {
  flex: none;
  transition: rotate 240ms var(--ease);
}

.pt-select:hover,
.pt-select-on {
  background: var(--subtle);
  color: var(--ink);
}

.pt-select-on svg {
  rotate: 180deg;
}

.pt-cta {
  flex: none;
}

.pt-close,
.pt-remove {
  display: grid;
  flex: none;
  place-items: center;
  width: 32px;
  height: 32px;
  border-radius: 999px;
  color: var(--faint);
  transition: background 200ms var(--ease), color 200ms var(--ease);
}

.pt-close:hover,
.pt-close-on,
.pt-remove:hover {
  background: var(--subtle);
  color: var(--ink);
}

.pt-slot {
  position: relative;
  align-self: flex-end;
  border-radius: 24px;
  overflow: hidden;
}

.pt-slot-ready {
  transition: width 460ms var(--ease), height 460ms var(--ease), border-radius 460ms var(--ease), opacity 360ms var(--ease), translate 520ms var(--ease), scale 520ms var(--ease), filter 360ms var(--ease);
}

.pt-slot-pill {
  border-radius: 20px;
}

.pt-wide {
  width: min(560px, calc(100vw - 32px));
}

.pt-list-card {
  display: flex;
  flex-direction: column;
  max-height: min(50vh, 440px);
}

.pt-morph-enter-active {
  transition: opacity 260ms var(--ease) 120ms, filter 260ms var(--ease) 120ms;
}

.pt-morph-leave-active {
  position: absolute;
  top: 0;
  right: 0;
  transition: opacity 160ms var(--ease), filter 160ms var(--ease);
}

.pt-morph-enter-from,
.pt-morph-leave-to {
  opacity: 0;
  filter: blur(4px);
}

.pt-list-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 16px 24px 8px;
  font-weight: 700;
}

.pt-list-actions {
  display: flex;
  align-items: center;
  gap: 16px;
}

.pt-add {
  display: inline-flex;
  align-items: center;
  gap: 4px;
  height: 28px;
  margin-right: -8px;
  padding: 0 12px 0 8px;
  border-radius: 999px;
  background: var(--subtle);
  color: var(--ink);
  font-size: 13px;
  font-weight: 500;
  transition: background 200ms var(--ease);
}

.pt-add:hover:not(:disabled) {
  background: #ededed;
}

.pt-add-on,
.pt-add-on:hover:not(:disabled) {
  background: var(--tint);
  color: var(--accent);
}

.pt-add-dot {
  width: 6px;
  height: 6px;
  margin: 0 4px;
  border-radius: 999px;
  background: currentColor;
  animation: pt-pulse 1.4s var(--ease) infinite;
}

.pt-add-label {
  display: inline-grid;
}

.pt-add-idle,
.pt-add-hover {
  grid-area: 1 / 1;
  transition: opacity 160ms var(--ease);
}

.pt-add-hover,
.pt-add-on:hover .pt-add-idle {
  opacity: 0;
}

.pt-add-on:hover .pt-add-hover {
  opacity: 1;
}




.pt-link {
  color: var(--muted);
  font-size: 13px;
  font-weight: 400;
}

.pt-link:hover {
  color: var(--ink);
}

.pt-list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin: 0;
  padding: 0 8px 8px;
  overflow-y: auto;
  list-style: none;
  scrollbar-width: thin;
}

.pt-item {
  display: flex;
  align-items: flex-start;
  gap: 16px;
  padding: 16px;
  border-radius: 16px;
  transition: background 200ms var(--ease);
}

.pt-item:hover,
.pt-item-active {
  background: var(--subtle);
}

.pt-item-done {
  opacity: 0.56;
}

.pt-item .pt-remove {
  opacity: 0;
  margin: -4px -8px 0 -8px;
}

.pt-item:hover .pt-remove {
  opacity: 1;
}

.pt-number {
  display: grid;
  flex: none;
  place-items: center;
  width: 24px;
  height: 24px;
  border-radius: 999px;
  background: var(--accent);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
}

.pt-item-done .pt-number {
  background: var(--subtle);
  color: var(--muted);
}

.pt-item-body {
  display: flex;
  flex: 1;
  flex-direction: column;
  gap: 4px;
  min-width: 0;
}

.pt-item-draft {
  cursor: pointer;
}

.pt-item-body:focus-visible {
  border-radius: 8px;
  outline: 2px solid var(--accent);
  outline-offset: 4px;
}

.pt-item-edit {
  display: none;
  flex: none;
  color: var(--ink);
  font-weight: 500;
}

.pt-item:hover .pt-item-edit,
.pt-item-body:focus-visible .pt-item-edit {
  display: inline;
}

.pt-item-text {
  white-space: pre-wrap;
  word-break: break-word;
}

.pt-item-meta {
  display: flex;
  gap: 8px;
  min-width: 0;
  color: var(--faint);
  font-size: 12px;
  line-height: 16px;
}

.pt-status {
  display: inline-flex;
  flex: none;
  align-items: center;
  gap: 4px;
  color: var(--muted);
}

.pt-status::before {
  content: '';
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--faint);
}

.pt-status-sent::before,
.pt-status-seen::before {
  background: var(--accent);
}

.pt-status-seen::before {
  animation: pt-pulse 1.4s var(--ease) infinite;
}

.pt-status-done::before {
  background: var(--ink);
}

.pt-reply {
  margin-top: 4px;
  padding: 8px 12px;
  border-radius: 12px;
  background: var(--paper);
  border: 1px solid var(--line);
  color: var(--ink);
  font-size: 13px;
  line-height: 18px;
}

.pt-reply::before {
  content: 'Claude  ';
  color: var(--accent);
  font-weight: 700;
  white-space: pre;
}

.pt-thumb {
  flex: none;
  width: 56px;
  height: 40px;
  object-fit: contain;
  border: 1px solid var(--line);
  border-radius: 8px;
  background: #fff;
  cursor: zoom-in;
}

.pt-menu {
  display: flex;
  flex-direction: column;
  gap: 4px;
  padding: 16px 8px 8px;
}

.pt-menu-title {
  padding: 0 16px 8px;
  font-weight: 700;
}

.pt-menu-item {
  display: flex;
  flex-direction: column;
  padding: 8px 16px;
  border-radius: 16px;
  text-align: left;
  transition: background 200ms var(--ease);
}

.pt-menu-item-title {
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 0;
}

.pt-badge {
  flex: none;
  padding: 0 8px;
  border-radius: 999px;
  background: var(--tint);
  color: var(--accent);
  font-size: 12px;
  line-height: 20px;
}

.pt-menu-item:hover {
  background: var(--subtle);
}

.pt-menu-item-on {
  background: var(--subtle);
}

.pt-menu-item {
  position: relative;
  padding-right: 40px;
}

.pt-menu-check {
  position: absolute;
  top: 50%;
  right: 16px;
  translate: 0 -50%;
  color: var(--ink);
}

.pt-menu-empty {
  padding: 8px 16px;
}

.pt-setting {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  margin-top: 4px;
  padding: 8px 16px;
  border-radius: 16px;
  color: var(--muted);
  cursor: pointer;
}

.pt-setting:hover {
  background: var(--subtle);
}

.pt-switch {
  appearance: none;
  position: relative;
  flex: none;
  width: 32px;
  height: 20px;
  margin: 0;
  border-radius: 999px;
  background: #e4e4e4;
  cursor: pointer;
  transition: background 240ms var(--ease);
}

.pt-switch::after {
  content: '';
  position: absolute;
  top: 2px;
  left: 2px;
  width: 16px;
  height: 16px;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 1px 2px rgba(26, 26, 26, 0.2);
  transition: translate 280ms var(--spring);
}

.pt-switch:checked {
  background: var(--ink);
}

.pt-switch:checked::after {
  translate: 12px 0;
}

.pt-start {
  display: flex;
  flex-direction: column;
  gap: 8px;
  margin: 8px 8px 0;
  padding: 16px;
  border: 1px solid var(--line);
  border-radius: 16px;
}

.pt-start-title {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 700;
}

.pt-start-dot {
  width: 6px;
  height: 6px;
  border-radius: 999px;
  background: var(--faint);
}

.pt-start-dot-on {
  background: var(--accent);
}

.pt-start-text {
  color: var(--muted);
  font-size: 13px;
  line-height: 18px;
}

.pt-command {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 8px 8px 8px 12px;
  border-radius: 12px;
  background: var(--subtle);
  text-align: left;
  transition: background 200ms var(--ease);
}

.pt-command:hover {
  background: #ededed;
}

.pt-command code {
  flex: 1;
  font: 12px/16px ui-monospace, SFMono-Regular, Menlo, monospace;
}

.pt-command-copy {
  flex: none;
  padding: 4px 8px;
  border-radius: 999px;
  background: var(--paper);
  color: var(--ink);
  font-size: 12px;
  font-weight: 500;
}

.pt-shortcuts {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  padding: 8px 16px 8px;
  color: var(--faint);
  font-size: 12px;
}

.pt-notice {
  padding: 8px 16px;
  border-radius: 16px;
  color: var(--muted);
  font-size: 13px;
}

@keyframes pt-sway {
  0%,
  100% {
    rotate: 0deg;
  }
  30% {
    rotate: -8deg;
  }
  60% {
    rotate: 5deg;
  }
}

@keyframes pt-pulse {
  50% {
    opacity: 0.3;
  }
}

.pt-fade-enter-active,
.pt-fade-leave-active {
  transition: opacity 160ms var(--ease);
}

.pt-fade-enter-from,
.pt-fade-leave-to {
  opacity: 0;
}

.pt-rise-enter-active {
  transition: opacity 420ms var(--ease), translate 520ms var(--ease), scale 520ms var(--ease), filter 420ms var(--ease);
}

.pt-rise-leave-active {
  transition: opacity 200ms var(--ease), translate 240ms var(--ease), scale 240ms var(--ease), filter 200ms var(--ease);
}

.pt-rise-enter-from,
.pt-rise-leave-to {
  opacity: 0;
  translate: 0 16px;
  scale: 0.96;
  filter: blur(8px);
}

.pt-pop-in-enter-active {
  transition: opacity 240ms var(--ease), scale 420ms var(--spring), filter 240ms var(--ease);
}

.pt-pop-in-leave-active {
  transition: opacity 160ms var(--ease), scale 160ms var(--ease), filter 160ms var(--ease);
}

.pt-pop-in-enter-from,
.pt-pop-in-leave-to {
  opacity: 0;
  scale: 0.9;
  filter: blur(6px);
}

.pt-pop-enter-active {
  animation: pt-stick 560ms var(--ease) both;
}

.pt-pop-leave-active {
  transition: opacity 200ms var(--ease), scale 200ms var(--ease), translate 200ms var(--ease);
}

.pt-pop-leave-to {
  opacity: 0;
  scale: 0.6;
}

@keyframes pt-stick {
  0% {
    opacity: 0;
    transform: translateY(-24px) rotate(-14deg);
  }
  55% {
    opacity: 1;
    transform: translateY(2px) rotate(3deg);
  }
  78% {
    transform: translateY(-1px) rotate(-1deg);
  }
  100% {
    transform: none;
  }
}

.pt-swap-enter-active,
.pt-swap-leave-active {
  transition: opacity 200ms var(--ease), translate 280ms var(--ease), filter 200ms var(--ease);
}

.pt-swap-enter-from {
  opacity: 0;
  translate: 0 6px;
  filter: blur(4px);
}

.pt-swap-leave-to {
  opacity: 0;
  translate: 0 -6px;
  filter: blur(4px);
}

.pt-item-enter-active {
  transition: opacity 360ms var(--ease), translate 480ms var(--ease), filter 360ms var(--ease);
  transition-delay: calc(var(--i, 0) * 40ms);
}

.pt-item-leave-active {
  position: absolute;
  left: 8px;
  right: 8px;
  transition: opacity 200ms var(--ease), scale 200ms var(--ease);
}

.pt-item-move {
  transition: transform 420ms var(--ease);
}

.pt-item-enter-from {
  opacity: 0;
  translate: 0 12px;
  filter: blur(6px);
}

.pt-item-leave-to {
  opacity: 0;
  scale: 0.96;
}

/* Too narrow for one row: the title gets its own, with Pause and Send at opposite ends of the next. */
@media (max-width: 520px) {
  .pt-dock {
    flex-wrap: wrap;
    gap: 8px;
    padding: 12px 16px 12px 20px;
  }

  .pt-copy {
    flex: 1 0 calc(100% - 64px);
  }

  .pt-dock-toggle {
    margin-right: auto;
  }

  .pt-dock > :not(.pt-grip, .pt-mark, .pt-copy) {
    order: 1;
  }

  .pt-cta-more {
    display: none;
  }
}

@media (prefers-reduced-motion: reduce) {
  *,
  *::before,
  *::after {
    animation: none !important;
    transition-duration: 1ms !important;
    transition-delay: 0ms !important;
  }
}
</style>
