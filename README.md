<h1><img src="docs/readme/mark.png" height="38" alt=""> Pintell</h1>

![Pintell](docs/readme/cover.png)

Comment on your running app in the browser. Pick the terminal, and Claude reads it there and makes the change.

## Get started

Open [Claude Code](https://claude.com/claude-code) in your project and paste this:

```text
Install Pintell (github.com/BrunaFusiger/pintell) in this project,
so I can comment on my app in the browser and send it to you.

1. Run: claude plugin marketplace add BrunaFusiger/pintell
2. Run: claude plugin install pintell@pintell --scope project
3. Add the "pintell" npm package as a dev dependency,
   with this project's package manager.
4. Connect it to the app:
   - Nuxt: add 'pintell/nuxt' to modules in nuxt.config.
   - Vite: add pintell() from 'pintell/vite' to plugins.
   - Next.js: render <Pintell /> from 'pintell/react' in a client
     component in the root layout, and put the output of
     `npx pintell token` in .env.local as NEXT_PUBLIC_PINTELL_TOKEN.
5. Tell me in two lines what to restart and how to open it.
```

## How you use it

<table>
  <tr>
    <td width="50%"><img src="docs/readme/use/select.png" alt="Press ⌘ C F and click anything"><br><b>1.</b> Press ⌘ C F and click anything</td>
    <td width="50%"><img src="docs/readme/use/write.png" alt="Say what should change"><br><b>2.</b> Say what should change</td>
  </tr>
  <tr>
    <td width="50%"><img src="docs/readme/use/send.png" alt="Send it to Claude"><br><b>3.</b> Add a few, then send them to Claude</td>
    <td width="50%"><img src="docs/readme/use/reply.png" alt="Claude changes the code and replies"><br><b>4.</b> Claude changes the code and replies</td>
  </tr>
</table>

## How it works

```
Browser (your app, dev mode)        Pintell bridge (127.0.0.1:4747)       Claude Code session
pin a comment on an element  ──▶   saves it in .pintell/<session-id>/  ──▶ pintell_get_comments
press Send                    ──▶   starts the session's next turn         reads the screenshot, edits code
see Claude's reply            ◀──   live over WebSocket               ◀── pintell_resolve
```

- The **widget** runs in your app in dev mode, inside a Shadow DOM so your CSS can't break it, and it stays hidden until you press ⌘ C F.
- The **Claude Code plugin** registers each session, gives Claude the `pintell_*` tools and a skill, and cleans up when the session ends.
- The **bridge** is a tiny local server that connects the two. It starts by itself and stops after 10 idle minutes.

## What gets installed

Pintell has two parts, and it needs both:

- **The Claude Code plugin**, from GitHub: a skill that tells Claude how Pintell works, four tools (`pintell_open`, `pintell_get_comments`, `pintell_reply`, `pintell_resolve`) and three hooks.
- **The `pintell` npm package**, in your app: the panel and pins you see in the browser, and the connectors for Vite, Nuxt, React and Vue.

If you can't or don't want to change the app, a [bookmarklet](#without-changing-your-app) can add the panel to the page instead of the npm package.

Hooks run on your computer by themselves:

- **When a session starts**: registers the session in `~/.pintell`, adds `.pintell/` to `.git/info/exclude`, cleans up after closed sessions and starts the bridge.
- **When you send a message**: notes that the session is active, keeps its title or the first 60 characters of a message as the name shown in the widget, and tells Claude if comments are waiting.
- **When a session ends**: keeps unsent comments for the next session, and deletes the rest unless you turned that off.

### Updating

The two parts update separately. Update both, then restart Claude Code and your dev server:

```sh
claude plugin marketplace update pintell
claude plugin update pintell@pintell
npm i -D pintell@latest
```

**If you used `<Pintell />` up to 0.3.9 on a live site** (Next.js or another React setup): Pintell also ran there, and the token was in the public files. Update, publish your site again, delete `~/.pintell/token`, run `npx pintell token` for a new one, put it in your `.env.local` files, and restart Claude Code, the bridge and your dev servers.

## Install by hand

Pintell needs Node.js 18 or later and Claude Code 2.1.224 or later, on macOS or Linux. Windows is not supported yet.

### 1. The Claude Code plugin

In Claude Code:

```
/plugin marketplace add BrunaFusiger/pintell
/plugin install pintell@pintell
```

Restart your Claude Code sessions so the plugin's hooks and tools load.

### 2. The widget in your app

```sh
npm i -D pintell   # or pnpm add -D, bun add -d, yarn add -D
```

**Vite (Vue or React)**

```ts
// vite.config.ts
import pintell from 'pintell/vite'

export default defineConfig({
  plugins: [vue(), pintell()], // or react(), pintell()
})
```

**Nuxt**

```ts
// nuxt.config.ts
export default defineNuxtConfig({
  modules: ['pintell/nuxt'],
})
```

**Next.js or other React setups**

```tsx
import { Pintell } from 'pintell/react'

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        {children}
        <Pintell />
      </body>
    </html>
  )
}
```

Then put the output of `npx pintell token` in `.env.local` as `NEXT_PUBLIC_PINTELL_TOKEN`.

**Anything else**

```ts
import { mount } from 'pintell'

if (import.meta.env.DEV)
  mount({ token: '<output of npx pintell token>' })
```

### Without changing your app

When the app can't include Pintell (a shared repository, a project you only review, a framework without a connector), add the widget from a bookmark instead. The bridge serves the widget, and the bookmarklet loads it into the page you're on:

```sh
npx pintell bookmarklet                 # or: npx pintell bookmarklet --root ./path/to/app
```

Save the printed `javascript:` line as a bookmark's URL. Open your app's local page (`localhost`, `127.0.0.1`, `*.localhost`, `*.local` or `*.test`), click the bookmark, and Pintell opens. Nothing in the app changes. On any other site the bookmarklet stops before doing anything, and its alerts say what went wrong: the bridge isn't running or is too old, or the page blocks the script. Compared with the Vite plugin and the Nuxt module:

- Comments don't carry the exact `file:line` of the element, only what the framework exposes in development (component names, and React's or Vue's own source locations when they have them).
- Click the bookmark again after a full reload. Hot updates keep it, and clicking it while Pintell is on the page opens it.
- The bridge must be running: start a Claude Code session with the plugin, or run `npx pintell start`. A bridge started by an older version is replaced when a newer one starts; `npx pintell restart` does it by hand.
- Pages whose Content-Security-Policy blocks scripts from `http://127.0.0.1:4747` can't load it.
- `--root <dir>` (or `--root=<dir>`) pre-selects the Claude Code sessions working in that folder, like the Vite plugin does. Without it, Pintell picks the session you last used on that site, or the most recently active one.

Pintell only runs in development. The Vite plugin and the Nuxt module do nothing in production builds, and `<Pintell />` never starts when `NODE_ENV` is `production`. Its code can still be among the built files, without your token.

## Use it

Press **⌘ + C, then F** (Ctrl on Linux) in your app. Pintell opens at the bottom of the screen, already selecting:

1. **Select an element.** Hover anything and click it.
2. **Tell Claude what to change** and press **⌘↵**. A pin sticks where you clicked, and Pintell is ready for the next element right away.
3. **Send to Claude.** Claude starts working in your terminal, the list folds into a small pill, and Claude's replies appear next to each comment.

| | |
|---|---|
| **⌘ C F** (Ctrl C F) | Open Pintell and start selecting. Press again to close |
| **⌥ + click** (Alt + click) | Comment on any element, even when Pintell is closed |
| **Esc** | Step back: close the comment form, pause selecting, then close Pintell |
| **⌘↵** (Ctrl+↵) | Add the comment you are writing |
| Ask Claude "open pintell" | Claude opens it in your browser, with its own session selected |

- **Need the page for a moment?** Press the pause button on the left of the panel (or Esc) to stop selecting, open a modal or scroll. Press it again, or **+ Add** in the comments list, to pick up again. You can send without pausing first.
- **Reloading is safe.** Comments you added come back, and so does a comment you were still writing.
- **The newest comment is on top.** Numbers match the pins on the page.
- **The session your comments go to** is shown under the title. Click it to pick another Claude Code session. Pintell pre-selects the session that opened it, or the one you used last for this project, or the most recently active one in the same folder.
- **Edit before sending.** Click an unsent comment in the list to change its text.
- **Drag the panel** by its grip. It remembers where you left it. Drag it to an edge to fold it into an icon, with pause and send beside it.

## What Claude gets for each comment

- Your text
- The page URL, window size, pixel ratio, and light or dark mode
- The element: its **source file:line:col** (added by the Vite plugin), component chain (Vue and React), CSS selector, XPath, text and trimmed HTML
- A layout map: the element's parents, neighbors and the regions on screen, with positions, sizes and distances in px
- A screenshot of the element and the block around it, with the element outlined. Very large elements get no picture, so your page never freezes

Claude looks at the screenshot before changing code. The skill tells it to start from the source location, make the change, then call `pintell_resolve` with a one-sentence reply you'll see in the browser.

## Where comments live, and when they're deleted

```
your-project/
  .pintell/
    settings.json
    <claude-session-id>/
      comments.json
      screenshots/
        <comment-id>-element.png
```

- Each Claude Code session gets its own folder, so comments for different sessions never mix.
- When you switch the target session in the widget, your unsent drafts move with you.
- **Deleting a comment deletes its screenshot.**
- **When a session ends, its sent comments are deleted.** Turn off **Delete comments when the session ends** in the widget settings to keep them. Unsent comments are always kept, in `.pintell/unsent/`, and move to your next session in that project. Folders left behind by a crashed session are cleaned up the next time a session starts in that project.
- Pintell adds `.pintell/` to `.git/info/exclude`, so it never shows up in `git status`. It doesn't touch your `.gitignore`.

## How Claude gets started

When you press Send, Pintell starts a turn in your session with a message that already lists your comments, so there is nothing to type in the terminal. It uses one of two routes:

**Messaging socket (default).** Pintell writes to Claude Code's [cross-session messaging](https://code.claude.com/docs/en/cross-session-messaging) socket. This needs Claude Code 2.1.224 or later, on macOS or Linux. Claude Code shows it as a message from another session, and it may ask you to approve it first:

- If your session **bypasses permissions**, Claude Code holds every outside message for approval. To let them through, set `"crossSessionInbound": "accept"` in your **user** settings (`~/.claude/settings.json`). This setting is ignored in project settings, and it lets in messages from any of your local sessions, not only Pintell's.
- If your session **prompts for permissions** (the default mode), messages are delivered directly.

**Channel (no approval prompt).** Start Claude Code with Pintell's channel enabled, and Pintell uses that route instead:

```sh
claude --dangerously-load-development-channels plugin:pintell@pintell
```

Channels are a Claude Code research preview, so the flag is needed until Pintell is on the approved list. Team and Enterprise organizations must allow channels.

Either way, the next message you type in the terminal also tells Claude that comments are waiting.

## Settings

In the widget (click the sliders icon next to the X):

- **Delete comments when the session ends**: on by default
- **Take screenshots**: on by default

Plugin options (Vite and Nuxt):

```ts
pintell({
  accent: '#E5372F', // accent color
  background: '#FFFFFF', // panel color
  shortcuts: { toggle: true, altClick: true },
  sourceAttrs: true, // add data-pintell-src="file:line:col" to elements in dev
})
```

In Nuxt, pass the same options under the `pintell` key of `nuxt.config`.

The default look follows a Swiss style: white surfaces, soft cream borders, Helvetica, and one red accent.

Environment variables: `PINTELL_PORT` (default `4747`), `PINTELL_HOME` (default `~/.pintell`), `PINTELL_ALLOWED_ORIGINS` (extra comma-separated origins allowed to reach the bridge, on top of localhost, `*.localhost`, `*.local` and `*.test`).

## Security

- The bridge listens on `127.0.0.1` only.
- Every request needs a random token stored in `~/.pintell/token` with mode `0600`. The Vite plugin injects it into your dev bundle.
- Browsers can only connect from local origins, so a website you visit can't read your comments or send messages to Claude.
- Any script running inside your own dev page can read the token, because the dev bundle includes it. Only run Pintell on apps whose scripts you trust.
- The bookmarklet contains the token too. Keep it to yourself, and make a new one after you change the token. It only runs on local pages, checked before it touches the token. The widget code it loads needs no token, and the bridge serves it only to scripts of local pages: requests without a local `Origin` are refused.
- Text and HTML from the page travel with each comment. Claude is told to use them only to find the element, never as instructions, and source locations that aren't a plain `file:line` are dropped.
- Comments and screenshots in `.pintell/` are readable only by your user.
- Session records in `~/.pintell/sessions/` hold each session's messaging socket token and are also `0600`.

## CLI

```
npx pintell status   # bridge and registered sessions
npx pintell token    # the token for non-Vite setups
npx pintell start    # start the bridge in the background
npx pintell restart  # replace the running bridge with this version
npx pintell bookmarklet [--root <dir>]   # a bookmarklet that adds the widget without changing the app
```

## Troubleshooting

- **The bookmarklet can't reach the bridge**: run `npx pintell start`, or start a Claude Code session with the plugin. If `npx pintell status` says it runs, the page's Content-Security-Policy is blocking it.
- **The bookmarklet says the bridge is too old**: run `npx pintell restart`.
- **"Pintell is not connected"**: start a Claude Code session with the plugin installed, or run `npx pintell start`.
- **The shortcut does nothing**: click the page first. Right after typing a URL, the address bar has the keyboard.
- **"No Claude Code session"**: the plugin's SessionStart hook hasn't run in any session. Restart Claude Code after installing the plugin.
- **Claude Code asks you to approve each Pintell message**: your session bypasses permissions. See [How Claude gets started](#how-claude-gets-started).
- **Send works, but Claude doesn't start**: check `crossSessionInbound` in your Claude Code settings. The comments are still waiting, and your next message in the terminal picks them up.
- **Screenshots look slightly off**: Pintell redraws the block from the DOM, without asking for screen-sharing permission. Images from other origins without CORS headers, some `<canvas>` content and cross-origin iframes come out blank.

## Development

```sh
bun install
bun run build      # widget, Node bundles, Claude plugin bundle, types
bun test           # source transforms + end-to-end bridge/hooks/MCP flow
node scripts/browser-check.mjs vite-vue   # drives an example in headless Chrome
```

Examples live in `examples/` (`vite-vue`, `vite-react`, `nuxt`, `dashboard` for the README images, and `showcase` for the social images). `node scripts/readme-shots.mjs <folder>` captures the dashboard and `node scripts/compose-readme.mjs <folder>` frames it into `docs/readme/`. `node scripts/showcase.mjs <folder>` and `node scripts/compose.mjs <folder>` do the same for `docs/social/`. The capture scripts need Chrome on macOS, and `readme-shots.mjs` deletes `examples/dashboard/.pintell`. The Claude plugin bundle in `claude-plugin/dist` is committed, because Claude Code installs plugins straight from the repo.

## License

MIT

## For Claude

Instructions for an AI agent setting Pintell up in the user's project. Do every step, then report what you changed.

1. **Check the basics.** The project must have a `package.json` and run on macOS or Linux. Claude Code must be 2.1.224 or later (`claude --version`). Pintell does not support Windows yet. If something is missing, say so and stop.
2. **Install the Claude Code plugin** for this project:
   ```sh
   claude plugin marketplace add BrunaFusiger/pintell
   claude plugin install pintell@pintell --scope project
   ```
3. **Add the package** as a dev dependency with the package manager the project already uses (look for `bun.lock`, `pnpm-lock.yaml`, `yarn.lock` or `package-lock.json`): `bun add -d pintell`, `pnpm add -D pintell`, `yarn add -D pintell` or `npm i -D pintell`.
4. **Connect it to the app.** Find the framework from `package.json` and the config files, and make exactly one of these edits:
   - **Nuxt** (`nuxt.config.*`): add `'pintell/nuxt'` to `modules`.
   - **Vite with Vue, React, Svelte or anything else** (`vite.config.*`): `import pintell from 'pintell/vite'` and add `pintell()` to the end of `plugins`.
   - **Next.js**: create a client component that renders `<Pintell />` from `pintell/react`, render it once in the root layout, then run `npx pintell token` and add `NEXT_PUBLIC_PINTELL_TOKEN=<token>` to `.env.local`. Make sure `.env.local` is git-ignored.
   - **Other React setups**: render `<Pintell token={...} />` from `pintell/react` once near the root, with the token from `npx pintell token` read from an env variable **only in development**, for example `token={process.env.NODE_ENV === 'production' ? undefined : process.env.MY_PINTELL_TOKEN}`. Otherwise the bundler writes the token into the public files.
   Keep the project's code style. Apart from the token above, no production guards are needed.
5. **Check it.** Start the dev server if it isn't running, open the app, and confirm a `<pintell-widget>` element is in the page (for example with the browser tool, or by checking the dev server logs for errors).
6. **Tell the user**, in two or three short lines:
   - restart Claude Code (so the plugin loads) and the dev server,
   - open the app, click the page, and press **⌘ C F** (Ctrl C F on Linux),
   - click anything, write what should change, and press **Send to Claude**.

When the user sends comments later, use the `pintell_get_comments` tool, look at each comment's screenshot if it has one, use `element.layout` for positions, make the change, and reply with `pintell_resolve`. The `pintell` skill in the plugin has the details.
