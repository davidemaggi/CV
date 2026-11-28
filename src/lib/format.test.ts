import { describe, expect, it } from 'vitest'
import { formatMonth, formatMonthNumeric, formatPeriod, monthsBetween, formatDuration } from './format'

describe('format', () => {
  it('formats a month per locale', () => {
    expect(formatMonth('2022-06', 'en')).toBe('Jun 2022')
    expect(formatMonth('2022-06', 'it')).toBe('giu 2022')
  })
  it('formats numeric months for ATS', () => {
    expect(formatMonthNumeric('2022-06')).toBe('06/2022')
    expect(formatMonthNumeric('2006-12')).toBe('12/2006')
  })
  it('formats ongoing periods', () => {
    expect(formatPeriod('2022-06', null, 'en')).toBe('Jun 2022 → now')
    expect(formatPeriod('2022-06', null, 'it')).toBe('giu 2022 → oggi')
  })
  it('counts months inclusively', () => {
    expect(monthsBetween('2020-04', '2022-05')).toBe(26)
    expect(monthsBetween('2015-01', '2015-01')).toBe(1)
  })
  it('formats durations', () => {
    expect(formatDuration(26, 'en')).toBe('2 yrs 2 mos')
    expect(formatDuration(12, 'it')).toBe('1 anno')
    expect(formatDuration(5, 'it')).toBe('5 mesi')
    expect(formatDuration(1, 'en')).toBe('1 mo')
  })
})
