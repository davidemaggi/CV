// Run `npm run build` first. Serves dist/, prints each locale's /print/ page to an A4 PDF
// and screenshots the top of the English page as the social preview (og.png).
//
// --private (npm run pdf:private, with PHONE set) prints a copy with the phone number into private/,
// which is gitignored, and skips public/ and og.png. The public PDFs never carry the number.
import { copyFile, mkdir, readFile } from 'node:fs/promises'
import { preview } from 'astro'
import { chromium } from 'playwright'

const LOCALES = ['it', 'en']
const PORT = 4331
const base = (process.env.BASE ?? '/CV').replace(/\/$/, '')
const PRIVATE = process.argv.includes('--private')

const hasPhone = async () => (await readFile('dist/en/print/index.html', 'utf8')).includes('href="tel:')
if (PRIVATE && !(await hasPhone())) {
  console.error('No phone in the build. Run: PHONE="+39 ..." npm run pdf:private')
  process.exit(1)
}
if (!PRIVATE && (await hasPhone())) {
  console.error('dist/ was built with PHONE set, so these PDFs would be public with your number. Run npm run build first.')
  process.exit(1)
}
const outDir = PRIVATE ? 'private' : 'dist'

const server = await preview({ root: process.cwd(), server: { port: PORT }, logLevel: 'warn' })
const browser = await chromium.launch()
try {
  await mkdir(PRIVATE ? 'private' : 'public', { recursive: true })
  for (const lang of LOCALES) {
    const page = await browser.newPage()
    await page.goto(`http://localhost:${PORT}${base}/${lang}/print/`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    const out = `${outDir}/davide-maggi-cv-${lang}.pdf`
    await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true })
    if (!PRIVATE) await copyFile(out, `public/davide-maggi-cv-${lang}.pdf`)
    console.log(`wrote ${out}`)
    await page.close()
  }
  if (!PRIVATE) {
    const og = await browser.newPage({ viewport: { width: 1200, height: 630 } })
    await og.goto(`http://localhost:${PORT}${base}/en/`, { waitUntil: 'networkidle' })
    await og.evaluate(() => document.fonts.ready)
    await og.addStyleTag({ content: '.band__bar,.tabs{display:none}.band .wrap{width:calc(100% - 144px)}.band__head{padding-top:72px}.band{min-height:100vh}' })
    await og.screenshot({ path: 'dist/og.png' })
    await copyFile('dist/og.png', 'public/og.png')
    console.log('wrote dist/og.png')
  }
} finally {
  await browser.close()
  await server.stop()
}
