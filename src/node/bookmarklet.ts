import type { ClientConfig } from '../shared/types'
import { resolve } from 'node:path'
import { BRIDGE_FEATURES } from '../shared/constants'
import { extraOrigins } from './origins'

/**
 * Builds a bookmarklet that loads the widget from the local bridge into the open page, for apps
 * that don't include Pintell. It carries the token, so treat it like the token.
 *
 * It stops on any page that isn't local before doing anything else. The check only uses `===`,
 * string indexing and `location`, which a page can't redefine, and the function is strict, so a
 * hostile page can't reach the token through patched built-ins or `caller`.
 */
export function bookmarklet(options: { port: number, token: string, root?: string }) {
  const config: ClientConfig = { port: options.port, token: options.token, open: true }
  if (options.root)
    config.root = resolve(options.root)
  const bridge = `http://127.0.0.1:${options.port}`
  const say = (text: string) => `alert(${JSON.stringify(`Pintell: ${text}`)})`
  const code = [
    `'use strict';`,
    `const h=location.hostname,o=location.origin,x=${JSON.stringify(extraOrigins())};`,
    `const end=s=>{if(h.length<=s.length)return false;for(let i=1;i<=s.length;i++)if(h[h.length-i]!==s[s.length-i])return false;return true};`,
    `let ok=h==='localhost'||h==='127.0.0.1'||h==='[::1]'||h==='0.0.0.0'||end('.localhost')||end('.local')||end('.test');`,
    `for(let i=0;i<x.length;i++)if(x[i]===o)ok=true;`,
    `if(!ok)return ${say('this bookmarklet only runs on local pages: localhost, 127.0.0.1, *.localhost, *.local and *.test.')};`,
    `const w=document.querySelector('pintell-widget');`,
    `if(w){if(window.pintell&&typeof window.pintell.open==='function')window.pintell.open();else ${say('it is already on this page. Press ⌘ C, then F (Ctrl on Linux) to open it.')};return}`,
    `let b;try{b=await(await fetch('${bridge}/health')).json()}catch(e){return ${say(`can't reach the bridge on 127.0.0.1:${options.port}. Run npx pintell start, or start a Claude Code session with the Pintell plugin. If it is running, this page's Content-Security-Policy blocks it.`)}}`,
    `if(!Array.isArray(b.features)||!b.features.includes('${BRIDGE_FEATURES.widget}'))return alert('Pintell: the running bridge ('+b.version+') is too old to serve the widget. Run npx pintell restart.');`,
    `let m;try{m=await import('${bridge}/web/client.js')}catch(e){return ${say(`this page blocked the widget script. Its Content-Security-Policy must allow scripts from ${bridge}.`)}}`,
    `try{m.mount(${JSON.stringify(config)})}catch(e){alert('Pintell: the widget failed to start: '+e.message)}`,
  ].join('')
  return `javascript:${encodeURIComponent(`(async()=>{${code}})()`)}`
}
