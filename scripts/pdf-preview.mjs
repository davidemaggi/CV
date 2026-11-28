// Dev helper: rasterizes the generated PDFs with pdf.js in Chromium, so you can eyeball them without poppler.
// Run after `npm run pdf`. Output: screenshots/pdf-{lang}[-ats]-{page}.png (gitignored).
import { createServer } from 'node:http'
import { mkdir, readFile } from 'node:fs/promises'
import { chromium } from 'playwright'

const FILES = {
  '/pdf.mjs': ['node_modules/pdfjs-dist/build/pdf.min.mjs', 'text/javascript'],
  '/worker.mjs': ['node_modules/pdfjs-dist/build/pdf.worker.min.mjs', 'text/javascript'],
  '/it.pdf': ['dist/davide-maggi-cv-it.pdf', 'application/pdf'],
  '/en.pdf': ['dist/davide-maggi-cv-en.pdf', 'application/pdf'],
  '/it-ats.pdf': ['dist/davide-maggi-cv-it-ats.pdf', 'application/pdf'],
  '/en-ats.pdf': ['dist/davide-maggi-cv-en-ats.pdf', 'application/pdf'],
}
const PAGE = `<body style="margin:0;background:#888"><script type="module">
import * as pdfjs from '/pdf.mjs'
pdfjs.GlobalWorkerOptions.workerSrc = '/worker.mjs'
const doc = await pdfjs.getDocument({ url: '/' + new URLSearchParams(location.search).get('l') + '.pdf' }).promise
for (let i = 1; i <= doc.numPages; i++) {
  const page = await doc.getPage(i)
  const vp = page.getViewport({ scale: 1.6 })
  const c = Object.assign(document.createElement('canvas'), { width: vp.width, height: vp.height })
  c.style.display = 'block'
  document.body.append(c)
  await page.render({ canvasContext: c.getContext('2d'), viewport: vp }).promise
}
document.title = 'done'
</script>`

const server = createServer(async (req, res) => {
  const hit = FILES[req.url.split('?')[0]]
  if (!hit) { res.setHeader('content-type', 'text/html'); return res.end(PAGE) }
  res.setHeader('content-type', hit[1])
  res.end(await readFile(hit[0]))
}).listen(4398)

await mkdir('screenshots', { recursive: true })
const browser = await chromium.launch()
const page = await browser.newPage({ viewport: { width: 952, height: 800 } })
page.on('pageerror', (e) => console.error(e.message))
page.on('console', (m) => m.type() === 'error' && console.error(m.text()))
for (const lang of ['it', 'en', 'it-ats', 'en-ats']) {
  await page.goto(`http://localhost:4398/?l=${lang}`)
  await page.waitForFunction(() => document.title === 'done')
  const canvases = await page.$$('canvas')
  for (const [i, c] of canvases.entries()) await c.screenshot({ path: `screenshots/pdf-${lang}-${i + 1}.png` })
}
await browser.close()
server.close()
console.log('done')
