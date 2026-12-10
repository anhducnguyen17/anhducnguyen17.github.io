// Real-time screenshots of an animated element, via the Chrome DevTools Protocol.
// Headless `--screenshot --virtual-time-budget` freezes compositor animations (CSS
// keyframes, Motion opacity/transform), so use this script to check animations.
//
// 1. Serve the build:   npm run build && npx vite preview --port 4173
// 2. Start a browser:   msedge --headless=new --remote-debugging-port=9333 --user-data-dir=<tmp dir> about:blank
// 3. Capture:           node scripts/capture-realtime.mjs "http://localhost:4173/work-experience/protonx" ".ai-visual--document" <out-prefix> 800 2500 6000 12000
//    → writes <out-prefix>-<ms>.png at each time (ms after scrolling the element into view).
import { writeFileSync } from 'node:fs'

const [, , url, selector, outPrefix, ...times] = process.argv
if (!url || !selector || !outPrefix || times.length === 0) {
  console.error('usage: node scripts/capture-realtime.mjs <url> <css-selector> <out-prefix> <ms> [<ms> ...]')
  process.exit(1)
}

const targets = await (await fetch('http://127.0.0.1:9333/json/list')).json()
const page = targets.find(target => target.type === 'page')
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise(resolve => ws.addEventListener('open', resolve, { once: true }))

let nextId = 0
const pending = new Map()
ws.addEventListener('message', event => {
  const message = JSON.parse(event.data)
  if (message.id && pending.has(message.id)) {
    pending.get(message.id)(message)
    pending.delete(message.id)
  }
})
const send = (method, params = {}) => new Promise(resolve => {
  const id = ++nextId
  pending.set(id, resolve)
  ws.send(JSON.stringify({ id, method, params }))
})
const sleep = ms => new Promise(resolve => setTimeout(resolve, ms))

await send('Emulation.setDeviceMetricsOverride', { width: 1280, height: 900, deviceScaleFactor: 1, mobile: false })
await send('Page.navigate', { url })
await sleep(2500)
await send('Runtime.evaluate', {
  expression: `document.documentElement.style.scrollBehavior = 'auto';
    document.querySelector(${JSON.stringify(selector)}).scrollIntoView({ block: 'start', behavior: 'instant' });
    window.scrollBy({ top: -90, behavior: 'instant' })`,
})

const start = Date.now()
for (const time of times.map(Number)) {
  await sleep(Math.max(0, time - (Date.now() - start)))
  const result = await send('Page.captureScreenshot', { format: 'png' })
  writeFileSync(`${outPrefix}-${time}.png`, Buffer.from(result.result.data, 'base64'))
  console.log(`captured ${outPrefix}-${time}.png`)
}
ws.close()
