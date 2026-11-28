// Checks the generated PDFs: A4, two pages at most, and readable by an ATS
// (extractable text, standard section headings in reading order, the name before any decoration, parseable dates).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'

const EXPECT = {
  en: { headings: ['Summary', 'Experience', 'Skills', 'Certifications', 'Languages'], present: 'Present' },
  it: { headings: ['Profilo', 'Esperienza', 'Competenze', 'Certificazioni', 'Lingue'], present: 'Presente' },
}

async function extract(lang) {
  const data = new Uint8Array(await readFile(`dist/davide-maggi-cv-${lang}.pdf`))
  const pdf = await getDocument({ data, useSystemFonts: true }).promise
  const pages = []
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    const { width, height } = page.getViewport({ scale: 1 })
    const content = await page.getTextContent()
    pages.push({ width, height, text: content.items.map((it) => it.str).join(' ') })
  }
  return pages
}

for (const lang of ['it', 'en']) {
  test(`davide-maggi-cv-${lang}.pdf`, async () => {
    const pages = await extract(lang)
    assert.ok(pages.length >= 1 && pages.length <= 2, `expected 1-2 pages, got ${pages.length}`)
    for (const p of pages) assert.ok(Math.abs(p.width - 595) < 2 && Math.abs(p.height - 842) < 2, `not A4: ${p.width}x${p.height}`)

    const text = pages.map((p) => p.text).join('\n')
    const { headings, present } = EXPECT[lang]

    // The name is the first thing a parser reads, before the "feat:" decoration.
    assert.ok(text.trimStart().startsWith('Davide Maggi'), `text starts with: ${text.trimStart().slice(0, 40)}`)
    assert.match(text, /me@davidemaggi\.dev/)
    assert.match(text, /linkedin\.com\/in\/davidemaggi/)

    // Standard headings, in the usual order.
    let last = -1
    for (const h of headings) {
      const at = text.indexOf(h)
      assert.ok(at > last, `heading "${h}" missing or out of order`)
      last = at
    }

    // Each job reads "role, company, dates" with numeric dates.
    assert.match(text, new RegExp(`Accenture Industry X\\s+06/2022 - ${present}`))
    assert.match(text, /Engineering S\.p\.A\.\s+04\/2020 - 05\/2022/)
    assert.doesNotMatch(text, /→/)
  })
}
