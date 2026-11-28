// Dev helper: screenshots of the built site. Usage: node scripts/shots.mjs (needs `npm run build`).
import { chromium } from 'playwright'
import { preview } from 'astro'

const server = await preview({ server: { port: 4329 }, logLevel: 'error' })
const url = `http://localhost:4329${(process.env.BASE ?? '/').replace(/\/$/, '')}`
const browser = await chromium.launch()
const shots = [
  { name: 'en-desktop', path: '/en/', w: 1440, h: 900, full: true },
  { name: 'en-desktop-fold', path: '/en/', w: 1440, h: 900 },
  { name: 'it-desktop-commits', path: '/it/#commits', w: 1440, h: 900, full: true },
  { name: 'en-desktop-checks', path: '/en/#checks', w: 1440, h: 900, full: true },
  { name: 'en-desktop-files', path: '/en/#files', w: 1440, h: 900, full: true },
  { name: 'it-mobile', path: '/it/', w: 390, h: 844, full: true },
  { name: 'it-mobile-commits', path: '/it/#commits', w: 390, h: 844, full: true },
]
for (const s of shots) {
  const page = await browser.newPage({ viewport: { width: s.w, height: s.h }, reducedMotion: 'reduce' })
  await page.goto(url + s.path, { waitUntil: 'networkidle' })
  await page.screenshot({ path: `screenshots/${s.name}.png`, fullPage: !!s.full })
  await page.close()
}
// merged state
const page = await browser.newPage({ viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' })
await page.goto(url + '/en/', { waitUntil: 'networkidle' })
await page.click('.band__merge')
await page.waitForTimeout(400)
await page.screenshot({ path: 'screenshots/en-merged.png' })
await page.keyboard.press('Escape')
await page.keyboard.press('g'); await page.keyboard.press('l')
await page.waitForTimeout(300)
await page.screenshot({ path: 'screenshots/en-gitlog.png' })
await browser.close()
await server.stop()
console.log('done')
