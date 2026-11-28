// Helpers shared by the two PDF editions: the pull request one (print.astro) and the plain ATS one (print-ats.astro).
import type { Check, CvData } from '../data/types'
import { formatMonthNumeric } from './format'

/** "06/2022 - Present": numeric dates, the format parsers read most reliably. */
export const period = (start: string, end: string | null, present: string) =>
  `${formatMonthNumeric(start)} - ${end ? formatMonthNumeric(end) : present}`

/** Link text without the scheme, so it stays short but still parses as a URL. */
export const bare = (href: string) => href.replace(/^https:\/\/(www\.)?/, '')

/** Certifications for the PDFs: minor ones dropped, split into exams and courses, newest first. */
export function pdfChecks(cv: CvData): { certs: Check[]; courses: Check[] } {
  const all = cv.checkGroups.flatMap((g) => g.checks).filter((c) => !c.minor)
  const byDate = (a: Check, b: Check) => b.date.localeCompare(a.date)
  return {
    certs: all.filter((c) => c.kind === 'cert').sort(byDate),
    courses: all.filter((c) => c.kind === 'course').sort(byDate),
  }
}

export const checkLine = (c: Check) => `${c.name}, ${c.issuer}, ${formatMonthNumeric(c.date)}`
