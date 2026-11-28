// Checks the generated PDFs, both editions (pull request and plain ATS): A4, two pages at most, and readable by an ATS.
// Everything here runs on the text a parser would extract: section headings alone on their line,
// "role, dates, company" for each job, no git decoration in the text stream, and no Type 3 fonts.
import { test } from 'node:test'
import assert from 'node:assert/strict'
import { readFile } from 'node:fs/promises'
import { getDocument } from 'pdfjs-dist/legacy/build/pdf.mjs'

const EXPECT = {
  en: {
    headings: ['Summary', 'Experience', 'Skills', 'Education', 'Certifications & Professional Development', 'Open source projects', 'Languages', 'Interests'],
    present: 'Present',
  },
  it: {
    headings: ['Profilo', 'Esperienza', 'Competenze', 'Istruzione', 'Certificazioni e formazione', 'Progetti open source', 'Lingue', 'Interessi'],
    present: 'Presente',
  },
}

// Strings that belong to the pull request decoration. They are drawn as vector shapes, so they must not be extractable.
const DECORATION = [/README\.md/, /git log/, /git diff/, /checks? (passed|superati)/, /feat:/, /feat\(/, /a22c0de/, /e20j4va/, /#1987/, /commented|ha commentato/, /new files|file nuovi/]

// Minor certifications stay on the web only.
const MINOR = [/Fundamentals of Digital Marketing/, /Big Data Foundations/, /TestComplete/, /ISTQB Foundation/, /Graph Developer, Associate/, /Nexi Dev Training/]

async function load(file) {
  const data = new Uint8Array(await readFile(`dist/${file}`))
  return { data, pdf: await getDocument({ data: data.slice(), useSystemFonts: true }).promise }
}

async function pages(pdf) {
  const out = []
  for (let i = 1; i <= pdf.numPages; i++) {
    const page = await pdf.getPage(i)
    const { width, height } = page.getViewport({ scale: 1 })
    const { items } = await page.getTextContent()
    out.push({ width, height, items: items.filter((it) => it.str.trim()) })
  }
  return out
}

/** Groups text items into lines by baseline, the way most parsers rebuild the reading order. */
function lines(items) {
  const rows = []
  for (const it of items) {
    const y = Math.round(it.transform[5])
    const row = rows.find((r) => Math.abs(r.y - y) <= 2)
    if (row) row.parts.push(it)
    else rows.push({ y, parts: [it] })
  }
  return rows
    .sort((a, b) => b.y - a.y)
    .map((r) => r.parts.sort((a, b) => a.transform[4] - b.transform[4]).map((p) => p.str).join(' ').replace(/\s+/g, ' ').trim())
}

for (const lang of ['it', 'en']) for (const suffix of ['', '-ats']) {
  const file = `davide-maggi-cv-${lang}${suffix}.pdf`
  test(file, async () => {
    const { data, pdf } = await load(file)
    const ps = await pages(pdf)
    assert.ok(ps.length >= 1 && ps.length <= 2, `expected 1-2 pages, got ${ps.length}`)
    for (const p of ps) assert.ok(Math.abs(p.width - 595) < 2 && Math.abs(p.height - 842) < 2, `not A4: ${p.width}x${p.height}`)

    // Old ATS (some Taleo and iCIMS versions) read Type 3 fonts as empty text.
    const types = new Set(new TextDecoder('latin1').decode(data).match(/\/Subtype\s*\/(Type3|TrueType|Type0|Type1|CIDFontType[02])/g))
    assert.ok(![...types].some((t) => t.includes('Type3')), `Type 3 fonts embedded: ${[...types].join(', ')}`)

    const all = ps.flatMap((p) => lines(p.items))
    const text = all.join('\n')
    const { headings, present } = EXPECT[lang]

    // The name is the first item, in one piece, and the headline follows it.
    assert.equal(ps[0].items[0].str.trim(), 'Davide Maggi')
    assert.equal(all[1], 'Engineering Manager & Software Architect')
    assert.match(text, /davide\.maggi@proton\.me/)
    assert.match(text, /\+39 351 573 1316/)
    assert.match(text, /linkedin\.com\/in\/davidemaggi/)

    // Parsers like pypdf or pdftotext -raw read items in the order they are written, not by position.
    // In that order the contacts must come right after the headline, before the first section.
    const raw = ps[0].items.map((it) => it.str.trim())
    const firstHeading = raw.indexOf(headings[0])
    for (const c of [/Rapallo/, /davide\.maggi@proton\.me/, /\+39 351 573 1316/, /linkedin\.com/]) {
      const at = raw.findIndex((s) => c.test(s))
      assert.ok(at > 1 && at < firstHeading, `${c} is written at item ${at}, after "${headings[0]}" (item ${firstHeading})`)
    }

    // Each section heading is alone on its line, in the usual order.
    let last = -1
    for (const h of headings) {
      const at = all.indexOf(h)
      assert.ok(at > last, `heading "${h}" not alone on a line, or out of order`)
      last = at
    }

    // Each job: role and dates on one line, the company alone on the next one.
    const job = (role, dates, company) => {
      const at = all.findIndex((l) => l === `${role} ${dates}`)
      assert.ok(at >= 0, `no line "${role} ${dates}"`)
      assert.equal(all[at + 1], company)
    }
    job('Engineering Manager & Software Architect', `06/2026 - ${present}`, 'Accenture Industry X')
    job('Software Architect & Tech Lead', '06/2022 - 05/2026', 'Accenture Industry X')
    job('Head of Java Development', '04/2020 - 05/2022', 'Engineering S.p.A.')

    for (const d of DECORATION) assert.doesNotMatch(text, d)
    for (const m of MINOR) assert.doesNotMatch(text, m)
    assert.match(text, /Professional Scrum Master/)
    assert.doesNotMatch(text, /→/)
  })
}
