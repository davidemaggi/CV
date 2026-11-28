import type { LocaleText } from './text'

const en: LocaleText = {
  meta: {
    title: 'Davide Maggi · Manager & System Architect',
    description: "Davide Maggi's CV, written as a pull request. Review it, then merge.",
  },
  role: 'Manager & System Architect',
  location: 'Rapallo (Genoa), Italy',
  phone: 'On request',
  languages: ['Italian (native)', 'English (C2)', 'French', 'Spanish'],
  prTitle: 'feat: hire Davide Maggi',
  summary: [
    'I run the team building a quality management platform at Accenture Industry X. Most of my week goes to people and delivery: setting goals, planning the work, helping engineers grow and keeping stakeholders agreed on what ships next.',
    'I got here the long way. I spent my first fifteen years writing and testing code, then moved into architecture and tech lead roles for travel and cruise companies like Carnival, MSC, GNV and Alpitour. I designed the architecture my team works on today, so when a technical call gets hard I can make it, or at least ask the right question.',
    "Off the clock I still ship: five open source projects so far, from a Kubernetes port-forward manager to a self-hosted certificate authority. It keeps my code reviews honest.",
  ],
  reviews: [
    {
      author: 'davidemaggi',
      badge: 'Author',
      body: "Some context the diff doesn't show. I played water polo in Serie A and later refereed it, which turns out to be good training for making unpopular calls in front of a crowd. I'm a certified drone pilot, I travel whenever I can, and I've rewatched Star Wars more times than I should admit on a CV.",
    },
    {
      author: 'lint',
      badge: 'Bot',
      body: '1 warning: candidate openly supports the Empire. Not blocking. Their project management was solid right up until the exhaust port.',
    },
  ],
  commits: {
    accenture: {
      message: 'feat(team): lead the people building a quality management platform',
      role: 'Manager, System Architect',
      body: 'I manage the team behind a quality management solution. The job is mostly people and delivery: goals, planning, growing the team and keeping stakeholders aligned on priorities and results. I designed the system architecture, so I still steer the technical choices and check that what we build fits both the business and the technical requirements.',
      added: ['a team to grow', 'stakeholders to keep aligned', 'the roadmap'],
      removed: ['most of my own commits'],
    },
    'engineering-java': {
      message: 'feat(java): own every Java project in the Travel BU',
      role: 'Head of Java Development, Travel, Hospitality & Logistics',
      client: 'Alpitour',
      body: 'I was responsible for every Java project in the business unit: working with clients, designing the solution end to end, hiring and mentoring the developers. Most of my time went to Alpitour, where I was solution architect and tech lead on both shared and brand-specific platforms, reporting directly to IT leadership. When a project needed extra hands, I still wrote back end and front end code.',
      added: ['hiring and mentoring', 'client ownership'],
      removed: ['one project at a time'],
    },
    'engineering-architect': {
      message: 'feat(arch): design asset management for a cruise fleet',
      role: 'Solution Architect / Business Analyst',
      client: 'Carnival (Costa Crociere), MSC, GNV',
      body: 'Engineering brought me in as a business analyst at Carnival (Costa Crociere) because I knew asset management. I went back to a technical role almost immediately, proposing and then building a cross-brand asset management system. After that I worked on architecture for the rest of the Travel & Hospitality unit, with clients like MSC and GNV.',
      added: ['architecture across brands'],
      removed: ["the BA badge (it didn't last)"],
    },
    spectec: {
      message: 'test: bring in test automation, plus a QA department to run it',
      role: 'Senior Software Tester, Test Automation Engineer',
      body: 'I joined as a tester, ended up running the QA department and introduced test automation in the company. It was my first time managing people, even if nobody called it that yet.',
      added: ['automated test suites', 'a QA department'],
      removed: ['manual regression runs'],
    },
    bhalu: {
      message: 'init: first commit',
      role: 'Programmer, consultant, founder',
      body: 'Right after school I started working as a programmer, mostly on web and mobile apps. I kept studying and trying every technology I could get my hands on, which is how this stack list got so long.',
      added: ['a lot of code'],
      removed: [],
    },
  },
  checkGroups: {
    leadership: 'Leadership & business',
    ai: 'AI & data',
    testing: 'Software testing',
    cloud: 'Cloud',
    data: 'Databases & APIs',
  },
  files: {
    people: 'team growth, hiring, mentoring',
    delivery: 'goals, planning, stakeholders, Scrum',
    architecture: 'microservices, micro-frontends, event-driven systems',
    cloud: 'Kubernetes, OpenShift, Azure, AWS, GCP',
    backend: '.NET, Java, Spring, Node.js',
    frontend: 'React, Angular, Electron',
    data: 'PostgreSQL, SQL Server, MongoDB, Redis, GraphQL',
    quality: 'test automation, ISTQB Advanced TAE',
    ai: 'agentic AI, skills for coding agents',
    meetings: 'side effect of the promotion',
    friday: "deleted. You're welcome.",
  },
  projects: {
    hodor: 'Holds the door to your Kubernetes clusters. Saved, shareable port-forwards.',
    queuecumber: 'Desktop inspector for RabbitMQ and Kafka traffic.',
    kamino: 'Self-hosted Obsidian sync that never throws anything away.',
    conrad: 'Self-hosted certificate authority with a built-in ACME server.',
    spellbook: 'Ready-made skills for AI coding agents. One command, any agent.',
  },
}

export default en
