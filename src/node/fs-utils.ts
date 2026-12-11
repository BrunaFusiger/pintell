import { randomUUID } from 'node:crypto'
import { mkdir, readFile, rename, rm, rmdir, stat, writeFile } from 'node:fs/promises'
import { dirname, resolve } from 'node:path'

const STALE_LOCK_MS = 10_000
const queues = new Map<string, Promise<unknown>>()

export async function readJson<T>(file: string, fallback: T): Promise<T> {
  try {
    return JSON.parse(await readFile(file, 'utf8')) as T
  }
  catch {
    return fallback
  }
}

export async function writeJson(file: string, value: unknown, mode = 0o600) {
  await mkdir(dirname(file), { recursive: true, mode: 0o700 })
  const temp = `${file}.${randomUUID()}.tmp`
  await writeFile(temp, `${JSON.stringify(value, null, 2)}\n`, { mode })
  await rename(temp, file)
}

async function acquire(path: string) {
  const lock = `${path}.lock`
  await mkdir(dirname(lock), { recursive: true, mode: 0o700 })
  for (let attempt = 0; ; attempt++) {
    try {
      await mkdir(lock)
      return () => rm(lock, { recursive: true, force: true })
    }
    catch (error) {
      const code = (error as NodeJS.ErrnoException).code
      if (code === 'ENOENT') {
        await mkdir(dirname(lock), { recursive: true, mode: 0o700 })
        continue
      }
      if (code !== 'EEXIST')
        throw error
      const age = await stat(lock).then(info => Date.now() - info.mtimeMs).catch(() => 0)
      if (age > STALE_LOCK_MS)
        await rm(lock, { recursive: true, force: true })
      await new Promise(resolve => setTimeout(resolve, Math.min(10 + attempt * 5, 50)))
    }
  }
}

/**
 * Removes empty directories walking up from `dir`, stopping before `stopAt`.
 * Uses `rmdir`, so any directory that still has files, subfolders or locks is left alone.
 */
export async function pruneEmptyDirs(dir: string, stopAt: string) {
  const root = resolve(stopAt)
  let current = resolve(dir)
  while (current !== root && current !== dirname(current)) {
    try {
      await rmdir(current)
    }
    catch (error) {
      if ((error as NodeJS.ErrnoException).code !== 'ENOENT')
        break
    }
    current = dirname(current)
  }
}

/**
 * Runs a task with exclusive access to the given paths, across this process and other Pintell processes.
 */
export function withLock<T>(paths: string[], task: () => Promise<T>): Promise<T> {
  const keys = [...new Set(paths)].sort()
  const previous = Promise.all(keys.map(key => queues.get(key)?.catch(() => {})))
  const run = previous.then(async () => {
    const releases: (() => Promise<void>)[] = []
    try {
      for (const key of keys)
        releases.push(await acquire(key))
      return await task()
    }
    finally {
      await Promise.all(releases.map(release => release()))
    }
  })
  for (const key of keys)
    queues.set(key, run)
  run.finally(() => {
    for (const key of keys) {
      if (queues.get(key) === run)
        queues.delete(key)
    }
  }).catch(() => {})
  return run
}
