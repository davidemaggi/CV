// Run `npm run build` first. Serves dist/ and prints two A4 PDFs per locale:
// the pull request edition (/print/ -> davide-maggi-cv-{lang}.pdf) and the plain ATS edition
// (/print-ats/ -> davide-maggi-cv-{lang}-ats.pdf). Then screenshots the English page as the social preview (og.png).
import { copyFile, mkdir } from 'node:fs/promises'
import { preview } from 'astro'
import { chromium } from 'playwright'

const LOCALES = ['it', 'en']
const EDITIONS = [{ route: 'print', suffix: '' }, { route: 'print-ats', suffix: '-ats' }]
const PORT = 4331
const base = (process.env.BASE ?? '/CV').replace(/\/$/, '')

const server = await preview({ root: process.cwd(), server: { port: PORT }, logLevel: 'warn' })
const browser = await chromium.launch()
try {
  await mkdir('public', { recursive: true })
  for (const lang of LOCALES) {
    for (const { route, suffix } of EDITIONS) {
      const page = await browser.newPage()
      await page.goto(`http://localhost:${PORT}${base}/${lang}/${route}/`, { waitUntil: 'networkidle' })
      await page.evaluate(() => document.fonts.ready)
      const name = `davide-maggi-cv-${lang}${suffix}.pdf`
      await page.pdf({ path: `dist/${name}`, format: 'A4', printBackground: true, preferCSSPageSize: true })
      await copyFile(`dist/${name}`, `public/${name}`)
      console.log(`wrote dist/${name}`)
      await page.close()
    }
  }
  const og = await browser.newPage({ viewport: { width: 1200, height: 630 } })
  await og.goto(`http://localhost:${PORT}${base}/en/`, { waitUntil: 'networkidle' })
  await og.evaluate(() => document.fonts.ready)
  await og.addStyleTag({ content: '.band__bar,.tabs{display:none}.band .wrap{width:calc(100% - 144px)}.band__head{padding-top:72px}.band{min-height:100vh}' })
  await og.screenshot({ path: 'dist/og.png' })
  await copyFile('dist/og.png', 'public/og.png')
  console.log('wrote dist/og.png')
} finally {
  await browser.close()
  await server.stop()
}
