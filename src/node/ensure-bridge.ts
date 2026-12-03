import { execFileSync, spawn } from 'node:child_process'
import { mkdirSync, openSync } from 'node:fs'
import process from 'node:process'
import { BRIDGE_FEATURES, PROTOCOL, VERSION } from '../shared/constants'
import { bridgeLog, homeDir, port } from './paths'

export interface BridgeHealth {
  protocol: number
  version?: string
  /** Missing before 0.3.12. */
  pid?: number
  /** Missing before 0.3.12. */
  features?: string[]
}

export async function bridgeHealth(timeout = 400): Promise<BridgeHealth | null> {
  try {
    const response = await fetch(`http://127.0.0.1:${port}/health`, { signal: AbortSignal.timeout(timeout) })
    const body = await response.json() as BridgeHealth & { name?: string }
    return body.name === 'pintell' ? body : null
  }
  catch {
    return null
  }
}

/**
 * Tells whether version `a` is older than `b`, comparing major, minor and patch.
 */
export function isOlder(a: string | undefined, b: string) {
  const parts = (value: string) => value.split(/[.+-]/).slice(0, 3).map(part => Number.parseInt(part, 10) || 0)
  if (!a)
    return true
  const [left, right] = [parts(a), parts(b)]
  for (let index = 0; index < 3; index++) {
    if (left[index] !== right[index])
      return left[index] < right[index]
  }
  return false
}

/**
 * Tells whether a running bridge should give way to this copy: it is older, or the same version
 * without a feature this copy has.
 */
export function isOutdated(health: BridgeHealth) {
  if (isOlder(health.version, VERSION))
    return true
  if (health.version !== VERSION)
    return false
  return Object.values(BRIDGE_FEATURES).some(feature => !health.features?.includes(feature))
}

/**
 * Finds the pid of the Pintell bridge listening on the port, for bridges whose /health doesn't say.
 * Only returns a process that runs `pintell bridge`.
 */
function listeningBridgePid(): number | null {
  try {
    const pids = execFileSync('lsof', ['-nP', '-t', `-iTCP:${port}`, '-sTCP:LISTEN'], { encoding: 'utf8', stdio: ['ignore', 'pipe', 'ignore'] })
      .split('\n').map(Number).filter(Boolean)
    for (const pid of pids) {
      const args = execFileSync('ps', ['-o', 'args=', '-p', String(pid)], { encoding: 'utf8' }).trim()
      if (/(?:pintell\.mjs|cli\.mjs|pintell)\s+bridge$/.test(args))
        return pid
    }
  }
  catch {}
  return null
}

/**
 * Stops the bridge running on the port. Sessions and browser widgets reconnect to the next one.
 */
export async function stopBridge(health?: BridgeHealth | null) {
  const current = health === undefined ? await bridgeHealth() : health
  if (!current)
    return true
  const pid = current.pid ?? listeningBridgePid()
  if (!pid)
    return false
  try {
    process.kill(pid, 'SIGTERM')
  }
  catch {
    return false
  }
  for (let attempt = 0; attempt < 30; attempt++) {
    await new Promise(resolve => setTimeout(resolve, 100))
    if (!await bridgeHealth(200))
      return true
  }
  return false
}

function spawnBridge(cliPath: string) {
  mkdirSync(homeDir, { recursive: true, mode: 0o700 })
  const log = openSync(bridgeLog, 'a')
  const child = spawn(process.execPath, [cliPath, 'bridge'], { detached: true, stdio: ['ignore', log, log], env: process.env })
  child.unref()
}

async function waitForBridge() {
  for (let attempt = 0; attempt < 30; attempt++) {
    await new Promise(resolve => setTimeout(resolve, 100))
    if (await bridgeHealth(200))
      return true
  }
  return false
}

/**
 * Makes sure the local Pintell bridge is running, starting it in the background when it is not.
 * A bridge older than this copy of Pintell is replaced, so the newest installed version serves.
 */
export async function ensureBridge(cliPath: string) {
  const health = await bridgeHealth()
  if (health) {
    if (!isOutdated(health)) {
      if (health.protocol !== PROTOCOL)
        process.stderr.write(`[pintell] bridge on port ${port} speaks protocol ${health.protocol}, expected ${PROTOCOL}. Update pintell and the Claude Code plugin to the same version.\n`)
      return true
    }
    if (!await stopBridge(health)) {
      process.stderr.write(`[pintell] an older bridge (${health.version ?? 'unknown version'}) runs on port ${port} and could not be stopped. Stop it, then run npx pintell start.\n`)
      return true
    }
  }
  spawnBridge(cliPath)
  return waitForBridge()
}

/**
 * Stops the running bridge, whatever its version, and starts this one.
 */
export async function restartBridge(cliPath: string) {
  if (!await stopBridge())
    return false
  spawnBridge(cliPath)
  return waitForBridge()
}

export async function notifyBridge(token: string) {
  try {
    await fetch(`http://127.0.0.1:${port}/refresh`, { method: 'POST', headers: { authorization: `Bearer ${token}` }, signal: AbortSignal.timeout(300) })
  }
  catch {}
}
