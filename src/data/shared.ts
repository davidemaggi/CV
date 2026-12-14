// Facts that don't change with the language: dates, stacks, certifications, numbers.
// Edit here once; the localized texts live in it.ts and en.ts.

export const PERSON = {
  name: 'Davide Maggi',
  email: 'davide.maggi@proton.me',
  phone: '+39 351 573 1316',
  avatar: 'davide-maggi.jpg',
  links: [
    { label: 'LinkedIn', handle: 'in/davidemaggi', href: 'https://www.linkedin.com/in/davidemaggi' },
    { label: 'GitHub', handle: 'davidemaggi', href: 'https://github.com/davidemaggi' },
    { label: 'Blog', handle: 'monkeyproof.dev', href: 'https://monkeyproof.dev' },
    { label: 'Web', handle: 'davidemaggi.dev', href: 'https://davidemaggi.dev' },
  ],
}

export const PR = { number: 1987, branch: 'davidemaggi:20-years-of-shipping', target: 'your-team:main' }

export const COMMITS = [
  {
    id: 'accenture',
    sha: 'a22c0de',
    company: 'Accenture Industry X',
    logo: 'logos/accenture.svg',
    start: '2026-06',
    end: null,
    stack: ['Microservices', 'Micro-frontends', 'Kubernetes', 'Azure', 'CI/CD'],
  },
  {
    id: 'accenture-architect',
    sha: 'a7ch1t3',
    company: 'Accenture Industry X',
    logo: 'logos/accenture.svg',
    start: '2022-06',
    end: '2026-05',
    stack: ['Microservices', 'Micro-frontends', 'Kubernetes', '.NET', 'React', 'PostgreSQL', 'MongoDB', 'RabbitMQ', 'GraphQL', 'Redis', 'Azure', 'IoT'],
  },
  {
    id: 'engineering-java',
    sha: 'e20j4va',
    company: 'Engineering S.p.A.',
    unit: 'Travel, Hospitality & Logistics',
    logo: 'logos/engineering.svg',
    start: '2020-04',
    end: '2022-05',
    stack: ['Java', 'Spring', 'Angular', 'Node.js', 'Electron', 'Kafka', 'Elasticsearch', 'AWS', 'Couchbase', 'DB2', 'DevOps'],
  },
  {
    id: 'engineering-architect',
    sha: 'c18a5e7',
    company: 'Engineering S.p.A.',
    logo: 'logos/engineering.svg',
    start: '2018-08',
    end: '2020-03',
    stack: ['.NET', 'Angular', 'React', 'Azure', 'AWS', 'GCP', 'Docker', 'Kubernetes', 'OpenShift', 'IoT', 'Splunk', 'SonarQube'],
  },
  {
    id: 'spectec',
    sha: '5pec7ec',
    company: 'SpecTec S.p.A.',
    logo: 'logos/spectec.svg',
    start: '2015-01',
    end: '2018-07',
    stack: ['Test automation', '.NET', 'SQL Server', 'Oracle', 'Sybase', 'PowerBuilder', 'Jenkins'],
  },
  {
    id: 'bhalu',
    sha: '0b4a1u0',
    company: 'Bhalu',
    logo: 'logos/self.svg',
    start: '2006-06',
    end: '2014-12',
    stack: ['.NET', 'Java', 'Android', 'iOS', 'Python', 'PHP', 'MySQL'],
  },
] as const

// kind: 'cert' is an exam-based certification, 'course' is training. minor: kept on the web, left out of the PDFs.
type CheckFact = { name: string; issuer: string; date: string; kind: 'cert' | 'course'; minor?: boolean; url?: string }

export const CHECKS: Record<string, CheckFact[]> = {
  leadership: [
    { name: 'People Leadership', issuer: 'Accenture', date: '2024-10', kind: 'course' },
    { name: 'Professional Scrum Master I (PSM I)', issuer: 'Scrum.org', date: '2019-07', kind: 'cert' },
    { name: 'Project Management Program', issuer: 'IBMI', date: '2020-05', kind: 'course' },
    { name: 'EF SET English 92/100 (C2 Proficient)', issuer: 'EF SET', date: '2020-05', kind: 'cert', minor: true },
    { name: 'Digital Technologies and the Future of Manufacturing', issuer: 'University of Michigan', date: '2022-05', kind: 'course' },
    { name: 'Industrial IoT on Google Cloud', issuer: 'Google', date: '2022-04', kind: 'course' },
    { name: 'Nexi Dev Training Program', issuer: 'Nexi', date: '2020-06', kind: 'course', minor: true },
    { name: 'Fundamentals of Digital Marketing', issuer: 'Google', date: '2020-04', kind: 'course', minor: true },
    { name: 'Maritime Logistics and Supply Chain Management', issuer: 'TH Lübeck', date: '2017-06', kind: 'course' },
  ],
  ai: [
    { name: 'Claude Certified Architect, Foundations', issuer: 'Anthropic', date: '2026-12', kind: 'cert', url: 'https://www.credly.com/badges/9c570129-4bce-4c44-b76d-4322788aa063/public_url' },
    { name: 'Reinvention with Agentic AI', issuer: 'Accenture', date: '2025-12', kind: 'course' },
    { name: 'Agentic AI Nanodegree', issuer: 'Udacity', date: '2025-11', kind: 'course' },
    { name: 'Azure AI Fundamentals', issuer: 'Microsoft', date: '2024-12', kind: 'cert' },
    { name: 'Machine Learning with TensorFlow on GCP', issuer: 'Google', date: '2020-06', kind: 'course' },
    { name: 'Machine Learning for Business Professionals', issuer: 'Google', date: '2020-04', kind: 'course' },
    { name: 'Big Data Foundations, Level 2', issuer: 'IBM', date: '2017-05', kind: 'course', minor: true },
  ],
  testing: [
    { name: 'ISTQB Advanced, Test Automation Engineer', issuer: 'ISTQB', date: '2017-07', kind: 'cert' },
    { name: 'TestComplete Graduate', issuer: 'SmartBear', date: '2017-05', kind: 'cert', minor: true },
    { name: 'ISTQB Foundation Level', issuer: 'ISTQB', date: '2016-04', kind: 'cert', minor: true },
  ],
  cloud: [
    { name: 'AWS Learning: Architecting', issuer: 'AWS', date: '2023-03', kind: 'course' },
    { name: 'GCP Developer Enablement Program', issuer: 'Google', date: '2020-06', kind: 'course' },
  ],
  data: [
    { name: 'Graph Developer, Professional', issuer: 'Apollo GraphQL', date: '2023-05', kind: 'cert' },
    { name: 'Graph Developer, Associate', issuer: 'Apollo GraphQL', date: '2023-05', kind: 'cert', minor: true },
    { name: 'Redis Certified Developer', issuer: 'Redis', date: '2022-03', kind: 'cert' },
    { name: 'Couchbase Certified Associate Architect', issuer: 'Couchbase', date: '2021-03', kind: 'cert' },
    { name: 'MongoDB Certification', issuer: 'MongoDB', date: '2018-09', kind: 'cert' },
  ],
}

export const CHECK_GROUP_ORDER = ['leadership', 'ai', 'testing', 'cloud', 'data'] as const

export const FILES = [
  { id: 'people', path: 'people/leadership.md', additions: 480, deletions: 0 },
  { id: 'delivery', path: 'delivery/planning.md', additions: 420, deletions: 12 },
  { id: 'architecture', path: 'architecture/distributed.yaml', additions: 390, deletions: 40 },
  { id: 'cloud', path: 'infra/kubernetes.yaml', additions: 310, deletions: 8 },
  { id: 'backend', path: 'backend/dotnet-and-java', additions: 350, deletions: 25 },
  { id: 'frontend', path: 'frontend/app.tsx', additions: 220, deletions: 15 },
  { id: 'data', path: 'data/schema.sql', additions: 260, deletions: 10 },
  { id: 'quality', path: 'quality/automation.feature', additions: 240, deletions: 0 },
  { id: 'ai', path: 'ai/agents.py', additions: 150, deletions: 0 },
  { id: 'meetings', path: 'calendar/meetings.ics', additions: 999, deletions: 0 },
  { id: 'friday', path: 'scripts/deploy-on-friday.sh', additions: 0, deletions: 66 },
] as const

export const PROJECTS = [
  { id: 'hodor', name: 'Hodor', repo: 'davidemaggi/Hodor', icon: 'projects/hodor.svg', stack: ['Kubernetes', 'Electron', 'React', 'TypeScript'] },
  { id: 'queuecumber', name: 'QueueCumber', repo: 'davidemaggi/QueueCumber', icon: 'projects/queuecumber.svg', stack: ['RabbitMQ', 'Kafka', 'Electron'] },
  { id: 'kamino', name: 'Kamino', repo: 'davidemaggi/Kamino', icon: 'projects/kamino.svg', stack: ['TypeScript', 'Node.js', 'PostgreSQL'] },
  { id: 'conrad', name: 'Conrad', repo: 'davidemaggi/Conrad', icon: 'projects/conrad.svg', stack: ['Go', 'React', 'SQLite'] },
  { id: 'spellbook', name: 'spellbook', repo: 'davidemaggi/spellbook', icon: 'projects/spellbook.svg', stack: ['Python', 'Agent Skills'] },
] as const

export type CommitId = (typeof COMMITS)[number]['id']
export type FileId = (typeof FILES)[number]['id']
export type ProjectId = (typeof PROJECTS)[number]['id']
export type CheckGroupId = (typeof CHECK_GROUP_ORDER)[number]
