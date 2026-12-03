import process from 'node:process'

const LOCAL_HOSTS = /^(?:localhost|127\.0\.0\.1|\[::1\]|0\.0\.0\.0|[\w.-]+\.(?:localhost|local|test))$/

/**
 * The origins PINTELL_ALLOWED_ORIGINS adds to the local ones.
 */
export function extraOrigins() {
  return (process.env.PINTELL_ALLOWED_ORIGINS ?? '').split(',').map(item => item.trim()).filter(Boolean)
}

/**
 * Tells whether a browser origin may reach the bridge. A request without an origin doesn't come from a page.
 */
export function allowedOrigin(origin: string | undefined) {
  if (!origin)
    return true
  if (extraOrigins().includes(origin))
    return true
  try {
    return LOCAL_HOSTS.test(new URL(origin).hostname)
  }
  catch {
    return false
  }
}
