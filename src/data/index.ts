import en from './en'
import it from './it'
import { CHECKS, CHECK_GROUP_ORDER, COMMITS, FILES, PERSON, PR, PROJECTS } from './shared'
import type { LocaleText } from './text'
import type { CvData, Locale } from './types'

export type { CvData, Locale } from './types'

export const LOCALES: Locale[] = ['it', 'en']

const TEXTS: Record<Locale, LocaleText> = { it, en }

export function getCv(locale: Locale): CvData {
  const t = TEXTS[locale]
  return {
    locale,
    meta: t.meta,
    person: {
      ...PERSON,
      links: [...PERSON.links],
      role: t.role,
      location: t.location,
      languages: t.languages,
      education: t.education,
    },
    pr: { ...PR, title: t.prTitle },
    summary: t.summary,
    ats: { summary: t.ats.summary, interests: t.ats.interests },
    reviews: t.reviews,
    commits: COMMITS.map((c) => ({ ...c, stack: [...c.stack], ...t.commits[c.id] })),
    checkGroups: CHECK_GROUP_ORDER.map((id) => ({ id, label: t.checkGroups[id], checks: CHECKS[id] })),
    files: FILES.map((f) => ({ id: f.id, path: f.path, additions: f.additions, deletions: f.deletions, note: t.files[f.id] })),
    projects: PROJECTS.map((p) => ({ name: p.name, repo: p.repo, icon: p.icon, stack: [...p.stack], tagline: t.projects[p.id], atsTagline: t.ats.projects[p.id] })),
  }
}
