import type { Locale } from '../data/types'

const MONTHS: Record<Locale, string[]> = {
  en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
  it: ['gen', 'feb', 'mar', 'apr', 'mag', 'giu', 'lug', 'ago', 'set', 'ott', 'nov', 'dic'],
}

const NOW: Record<Locale, string> = { en: 'now', it: 'oggi' }

export function formatMonth(ym: string, locale: Locale): string {
  const [y, m] = ym.split('-').map(Number)
  return `${MONTHS[locale][m - 1]} ${y}`
}

/** '2022-06' -> '06/2022'. Numeric, so an ATS parses it in any language. */
export function formatMonthNumeric(ym: string): string {
  const [y, m] = ym.split('-')
  return `${m}/${y}`
}

export function formatPeriod(start: string, end: string | null, locale: Locale): string {
  return `${formatMonth(start, locale)} → ${end ? formatMonth(end, locale) : NOW[locale]}`
}

export function currentMonth(date = new Date()): string {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`
}

/** Inclusive month count between two 'YYYY-MM' values. */
export function monthsBetween(start: string, end: string): number {
  const [ys, ms] = start.split('-').map(Number)
  const [ye, me] = end.split('-').map(Number)
  return (ye - ys) * 12 + (me - ms) + 1
}

export function formatDuration(months: number, locale: Locale): string {
  const y = Math.floor(months / 12)
  const m = months % 12
  const words = locale === 'en'
    ? { y: (n: number) => (n === 1 ? '1 yr' : `${n} yrs`), m: (n: number) => (n === 1 ? '1 mo' : `${n} mos`) }
    : { y: (n: number) => (n === 1 ? '1 anno' : `${n} anni`), m: (n: number) => (n === 1 ? '1 mese' : `${n} mesi`) }
  return [y ? words.y(y) : '', m ? words.m(m) : ''].filter(Boolean).join(' ')
}
