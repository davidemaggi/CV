import { describe, expect, it } from 'vitest'
import { LOCALES, getCv } from './index'

const it_ = getCv('it')
const en = getCv('en')

describe('cv data', () => {
  it('has both locales', () => {
    expect(LOCALES).toEqual(['it', 'en'])
  })

  it('keeps commits identical in structure across locales', () => {
    expect(it_.commits.map((c) => c.id)).toEqual(en.commits.map((c) => c.id))
    expect(it_.commits.map((c) => [c.start, c.end, c.sha])).toEqual(en.commits.map((c) => [c.start, c.end, c.sha]))
  })

  it('keeps checks identical in structure across locales', () => {
    expect(it_.checkGroups.map((g) => [g.id, g.checks.length])).toEqual(en.checkGroups.map((g) => [g.id, g.checks.length]))
    const total = en.checkGroups.reduce((n, g) => n + g.checks.length, 0)
    expect(total).toBe(25)
  })

  it('orders commits newest first with valid ranges', () => {
    for (const cv of [it_, en]) {
      const starts = cv.commits.map((c) => c.start)
      expect([...starts].sort().reverse()).toEqual(starts)
      for (const c of cv.commits) if (c.end) expect(c.start <= c.end).toBe(true)
      expect(cv.commits.filter((c) => c.end === null)).toHaveLength(1)
    }
  })

  it('presents Alpitour as a client of Engineering, not a separate job', () => {
    for (const cv of [it_, en]) {
      expect(cv.commits.some((c) => c.company.includes('Alpitour'))).toBe(false)
      const eng = cv.commits.find((c) => c.id === 'engineering-java')
      expect(eng?.client).toContain('Alpitour')
    }
  })

  it('uses the public contact email', () => {
    expect(en.person.email).toBe('davide.maggi@proton.me')
    expect(it_.person.email).toBe('davide.maggi@proton.me')
    expect(en.person.phone).toBe('+39 351 573 1316')
    expect(it_.person.phone).toBe('+39 351 573 1316')
  })

  it('contains no em or en dashes in prose', () => {
    const prose = JSON.stringify([it_, en])
    expect(prose).not.toMatch(/[–—]/)
  })
})
