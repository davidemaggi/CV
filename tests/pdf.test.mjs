// Checks the generated PDFs: they exist, fit in two A4 pages, and the text is extractable (ATS-friendly).
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'

for (const lang of ['it', 'en']) {
  test(`davide-maggi-cv-${lang}.pdf`, async () => {
    const data = new Uint8Array(await readFile(`dist/davide-maggi-cv-${lang}.pdf`))
    const pdf = await getDocument({ data, useSystemFonts: true }).promise
    assert.ok(pdf.numPages >= 1 && pdf.numPages <= 2, `expected 1-2 pages, got ${pdf.numPages}`)

    const page = await pdf.getPage(1)
    const { width, height } = page.getViewport({ scale: 1 })
    assert.ok(Math.abs(width - 595) < 2 && Math.abs(height - 842) < 2, `not A4: ${width}x${height}`)

    let text = ''
    for (let i = 1; i <= pdf.numPages; i++) {
      const content = await (await pdf.getPage(i)).getTextContent()
      text += content.items.map((it) => it.str).join(' ') + '\n'
    }
    assert.match(text, /Davide Maggi/)
    assert.match(text, /me@davidemaggi\.dev/)
    assert.match(text, /Accenture/)
  })
}
