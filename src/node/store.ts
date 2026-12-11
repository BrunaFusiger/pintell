import type { NewComment, PintellLayout, PintellComment, PintellSettings } from '../shared/types'
import { randomUUID } from 'node:crypto'
import { existsSync } from 'node:fs'
import { copyFile, mkdir, readdir, rename, rm, unlink, writeFile } from 'node:fs/promises'
import { join } from 'node:path'
import { pruneEmptyDirs, readJson, withLock, writeJson } from './fs-utils'
import { projectDataDir, screenshotsDir, sessionDataDir } from './paths'

export const defaultSettings: PintellSettings = {
  deleteOnSessionEnd: true,
  wakeOnSend: true,
  screenshots: true,
}

export const UNSENT = 'unsent'

const SHOT_NAME = /^[\w-]+-(?:element|viewport)\.png$/
const SOURCE = /^[\w./@~+-]{1,300}:\d{1,7}(?::\d{1,7})?$/

function settingsFile(cwd: string) {
  return join(projectDataDir(cwd), 'settings.json')
}

function clean(value: unknown, max: number) {
  return String(value ?? '').replace(/\s+/g, ' ').trim().slice(0, max)
}

function number(value: unknown) {
  return Number.isFinite(value) ? Math.round(value as number) : 0
}

function cleanBox(value: any) {
  return { name: clean(value?.name, 80), x: number(value?.x), y: number(value?.y), width: number(value?.width), height: number(value?.height) }
}

function cleanNth(value: unknown) {
  return typeof value === 'string' && /^\d{1,4}\/\d{1,4}$/.test(value) ? value : null
}

function cleanNeighbor(value: any): PintellLayout['next'] {
  if (!value || typeof value !== 'object')
    return null
  const side = ['left', 'right', 'above', 'below'].includes(value.side) ? value.side : 'overlaps'
  return { ...cleanBox(value), side, distance: number(value.distance) }
}

function cleanLayout(value: any): PintellLayout | undefined {
  if (!value || typeof value !== 'object')
    return undefined
  const list = (items: unknown, max: number): any[] => Array.isArray(items) ? items.slice(0, max) : []
  return {
    scroll: { x: number(value.scroll?.x), y: number(value.scroll?.y) },
    page: { width: number(value.page?.width), height: number(value.page?.height) },
    nth: cleanNth(value.nth),
    style: clean(value.style, 300),
    ancestors: list(value.ancestors, 6).map(item => ({ ...cleanBox(item), nth: cleanNth(item?.nth), style: clean(item?.style, 300) })),
    previous: cleanNeighbor(value.previous),
    next: cleanNeighbor(value.next),
    landmarks: list(value.landmarks, 8).map(cleanBox),
  }
}

function cleanElement(element: NewComment['element']): NewComment['element'] {
  const source = typeof element?.source === 'string' && SOURCE.test(element.source) ? element.source : null
  return {
    ...element,
    selector: clean(element?.selector, 2000),
    xpath: clean(element?.xpath, 2000),
    tag: clean(element?.tag, 64),
    text: clean(element?.text, 300),
    html: String(element?.html ?? '').slice(0, 1600),
    components: Array.isArray(element?.components) ? element.components.slice(0, 8).map(name => clean(name, 80)) : [],
    source,
    layout: cleanLayout(element?.layout),
  }
}

function commentsFile(cwd: string, sessionId: string) {
  return join(sessionDataDir(cwd, sessionId), 'comments.json')
}

export function isScreenshotName(name: string) {
  return SHOT_NAME.test(name)
}

export async function readSettings(cwd: string): Promise<PintellSettings> {
  return { ...defaultSettings, ...await readJson<Partial<PintellSettings>>(settingsFile(cwd), {}) }
}

export async function writeSettings(cwd: string, patch: Partial<PintellSettings>) {
  if (!existsSync(cwd))
    return readSettings(cwd)
  return withLock([settingsFile(cwd)], async () => {
    const next = { ...await readSettings(cwd) }
    for (const key of Object.keys(defaultSettings) as (keyof PintellSettings)[]) {
      if (typeof patch[key] === 'boolean')
        next[key] = patch[key]
    }
    await writeJson(settingsFile(cwd), next)
    return next
  })
}

export async function readComments(cwd: string, sessionId: string) {
  return readJson<PintellComment[]>(commentsFile(cwd, sessionId), [])
}

async function writeComments(cwd: string, sessionId: string, comments: PintellComment[]) {
  await writeJson(commentsFile(cwd, sessionId), comments)
}

async function saveShot(cwd: string, sessionId: string, name: string, dataUrl: string | undefined) {
  const match = dataUrl?.match(/^data:image\/png;base64,(.+)$/)
  if (!match)
    return undefined
  const dir = screenshotsDir(cwd, sessionId)
  await mkdir(dir, { recursive: true, mode: 0o700 })
  await writeFile(join(dir, name), Buffer.from(match[1], 'base64'), { mode: 0o600 })
  return name
}

export async function addComment(cwd: string, sessionId: string, input: NewComment, shots: { element?: string, viewport?: string } = {}) {
  if (!existsSync(cwd))
    throw new Error('The session folder no longer exists.')
  const id = randomUUID().slice(0, 8)
  const now = new Date().toISOString()
  const comment: PintellComment = {
    id,
    sessionId,
    createdAt: now,
    updatedAt: now,
    url: clean(input.url, 2000),
    path: clean(input.path, 1000) || '/',
    pageTitle: clean(input.pageTitle, 200),
    viewport: { width: Number(input.viewport?.width) || 0, height: Number(input.viewport?.height) || 0, dpr: Number(input.viewport?.dpr) || 1 },
    colorScheme: input.colorScheme === 'dark' ? 'dark' : 'light',
    element: cleanElement(input.element),
    text: String(input.text ?? '').trim().slice(0, 5000),
    status: 'draft',
    reply: null,
    screenshots: {
      element: await saveShot(cwd, sessionId, `${id}-element.png`, shots.element),
      viewport: await saveShot(cwd, sessionId, `${id}-viewport.png`, shots.viewport),
    },
  }
  await withLock([commentsFile(cwd, sessionId)], async () => {
    const comments = await readComments(cwd, sessionId)
    comments.push(comment)
    await writeComments(cwd, sessionId, comments)
  })
  return comment
}

export async function updateComments(cwd: string, sessionId: string, change: (comments: PintellComment[]) => PintellComment[] | void) {
  if (!existsSync(commentsFile(cwd, sessionId))) {
    const empty: PintellComment[] = []
    return change(empty) ?? empty
  }
  return withLock([commentsFile(cwd, sessionId)], async () => {
    const comments = await readComments(cwd, sessionId)
    const before = JSON.stringify(comments)
    const next = change(comments) ?? comments
    if (JSON.stringify(next) !== before)
      await writeComments(cwd, sessionId, next)
    return next
  })
}

async function removeShots(cwd: string, sessionId: string, comment: PintellComment) {
  for (const name of Object.values(comment.screenshots)) {
    if (name && isScreenshotName(name))
      await rm(join(screenshotsDir(cwd, sessionId), name), { force: true })
  }
}

export async function deleteComment(cwd: string, sessionId: string, id: string) {
  if (!existsSync(commentsFile(cwd, sessionId)))
    return
  return withLock([commentsFile(cwd, sessionId)], async () => {
    const comments = await readComments(cwd, sessionId)
    const target = comments.find(comment => comment.id === id)
    if (!target)
      return
    await removeShots(cwd, sessionId, target)
    await writeComments(cwd, sessionId, comments.filter(comment => comment.id !== id))
  })
}

async function moveFile(from: string, to: string) {
  try {
    await rename(from, to)
  }
  catch (error) {
    const code = (error as NodeJS.ErrnoException).code
    if (code === 'ENOENT')
      return
    if (code !== 'EXDEV')
      throw error
    await copyFile(from, to)
    await unlink(from)
  }
}

/**
 * Moves the unsent comments, with their screenshots, from one session's folder to another's.
 */
export async function moveDrafts(fromCwd: string, from: string, toCwd: string, to: string) {
  if (!existsSync(commentsFile(fromCwd, from)) || !existsSync(toCwd))
    return
  const peek = await readComments(fromCwd, from)
  if (!peek.some(comment => comment.status === 'draft'))
    return
  await withLock([commentsFile(fromCwd, from), commentsFile(toCwd, to)], async () => {
    const source = await readComments(fromCwd, from)
    const drafts = source.filter(comment => comment.status === 'draft')
    if (!drafts.length)
      return
    const targetDir = screenshotsDir(toCwd, to)
    await mkdir(targetDir, { recursive: true, mode: 0o700 })
    for (const comment of drafts) {
      for (const name of Object.values(comment.screenshots)) {
        if (name && isScreenshotName(name))
          await moveFile(join(screenshotsDir(fromCwd, from), name), join(targetDir, name))
      }
      comment.sessionId = to
    }
    const target = await readComments(toCwd, to)
    await writeComments(toCwd, to, [...target, ...drafts])
    const remaining = source.filter(comment => comment.status !== 'draft')
    if (from === UNSENT && !remaining.length)
      await rm(sessionDataDir(fromCwd, from), { recursive: true, force: true })
    else
      await writeComments(fromCwd, from, remaining)
  })
  await pruneEmptyDirs(sessionDataDir(fromCwd, from), fromCwd)
  await pruneEmptyDirs(sessionDataDir(toCwd, to), toCwd)
}

/**
 * Keeps a session's unsent comments in the project's unsent folder, so the next session picks them up.
 */
export async function parkDrafts(cwd: string, sessionId: string) {
  await moveDrafts(cwd, sessionId, cwd, UNSENT)
}

/**
 * Moves comments left unsent by a closed session into this session.
 */
export async function adoptDrafts(cwd: string, sessionId: string) {
  await moveDrafts(cwd, UNSENT, cwd, sessionId)
}

export async function deleteSessionData(cwd: string, sessionId: string) {
  if (!existsSync(sessionDataDir(cwd, sessionId))) {
    if (existsSync(projectDataDir(cwd)))
      await pruneEmptyDirs(projectDataDir(cwd), cwd)
    return
  }
  await withLock([commentsFile(cwd, sessionId)], () => rm(sessionDataDir(cwd, sessionId), { recursive: true, force: true }))
  await pruneEmptyDirs(sessionDataDir(cwd, sessionId), cwd)
}

export async function listSessionFolders(cwd: string) {
  try {
    const entries = await readdir(projectDataDir(cwd), { withFileTypes: true })
    return entries.filter(entry => entry.isDirectory() && entry.name !== UNSENT).map(entry => entry.name)
  }
  catch {
    return []
  }
}
