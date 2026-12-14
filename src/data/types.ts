export type Locale = 'it' | 'en'

/** One role in the career history, shown as a commit. Newest first. */
export interface Commit {
  id: string
  sha: string
  /** Conventional-commit style headline. */
  message: string
  role: string
  company: string
  logo: string
  /** 'YYYY-MM' */
  start: string
  /** 'YYYY-MM' or null when ongoing. */
  end: string | null
  body: string
  added: string[]
  removed: string[]
  /** Outcomes, one bullet each. The ATS edition of the PDF shows these instead of body. */
  highlights: string[]
  stack: string[]
  client?: string
  /** Business unit inside the company, kept out of the role so parsers can split role and employer. */
  unit?: string
}

export interface Check {
  name: string
  issuer: string
  /** 'YYYY-MM' */
  date: string
  kind: 'cert' | 'course'
  /** Shown on the web, left out of the PDFs. */
  minor?: boolean
  /** Public verification page (e.g. Credly), linked from the name on the web. */
  url?: string
}

export interface CheckGroup {
  id: string
  label: string
  checks: Check[]
}

export interface FileChange {
  id: string
  path: string
  additions: number
  deletions: number
  note: string
}

export interface Project {
  name: string
  repo: string
  icon: string
  tagline: string
  /** Functional description for the ATS edition, no wordplay. */
  atsTagline: string
  stack: string[]
}

export interface Review {
  author: string
  badge: string
  body: string
}

export interface Link {
  label: string
  handle: string
  href: string
}

export interface CvData {
  locale: Locale
  meta: { title: string; description: string }
  person: {
    name: string
    role: string
    location: string
    email: string
    phone: string
    avatar: string
    links: Link[]
    languages: string[]
    education: string
  }
  pr: { title: string; number: number; branch: string; target: string }
  summary: string[]
  ats: { summary: string[]; interests: string }
  reviews: Review[]
  commits: Commit[]
  checkGroups: CheckGroup[]
  files: FileChange[]
  projects: Project[]
}
