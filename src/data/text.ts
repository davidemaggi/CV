import type { CheckGroupId, CommitId, FileId, ProjectId } from './shared'
import type { Review } from './types'

/** Everything that needs translating. One object per locale. */
export interface LocaleText {
  meta: { title: string; description: string }
  role: string
  location: string
  languages: string[]
  education: string
  prTitle: string
  summary: string[]
  reviews: Review[]
  commits: Record<CommitId, { message: string; role: string; body: string; highlights: string[]; added: string[]; removed: string[]; client?: string }>
  checkGroups: Record<CheckGroupId, string>
  files: Record<FileId, string>
  projects: Record<ProjectId, string>
}
