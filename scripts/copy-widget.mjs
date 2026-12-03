// Copies the widget bundle into the Claude Code plugin, so the bridge can serve it to the
// bookmarklet when the plugin started it. The plugin doesn't ship source maps, so their
// references are dropped.
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs'
import { join } from 'node:path'

const from = 'dist'
const to = join('claude-plugin', 'dist', 'web')
mkdirSync(to, { recursive: true })
for (const name of readdirSync(from).filter(file => file.endsWith('.js'))) {
  const code = readFileSync(join(from, name), 'utf8').replace(/\n\/\/# sourceMappingURL=\S+\s*$/, '\n')
  writeFileSync(join(to, name), code)
}
