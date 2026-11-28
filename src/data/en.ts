import type { LocaleText } from './text'

const en: LocaleText = {
  meta: {
    title: 'Davide Maggi · Engineering Manager & Software Architect',
    description: "Davide Maggi's CV, written as a pull request. Review it, then merge.",
  },
  role: 'Engineering Manager & Software Architect',
  location: 'Rapallo (Genoa), Italy',
  languages: ['Italian (native)', 'English (C2)', 'French (B1)', 'Spanish (B1)'],
  education: 'High school diploma in Accounting and Computer Programming (Ragioniere Programmatore), Italy',
  prTitle: 'feat: hire Davide Maggi',
  summary: [
    'Engineering manager with 20+ years in software. At Accenture Industry X I lead about ten engineers directly, and around thirty once you count the teams we deliver with, on a quality management platform for a global food-packaging manufacturer. Most of my week goes to people and delivery: hiring, goals, performance reviews, career paths, the roadmap and keeping stakeholders agreed on what ships next.',
    'I got here the long way. I spent my first fifteen years writing and testing code, then moved into architecture and tech lead roles for travel and cruise companies like Carnival, MSC, GNV and Alpitour. I designed the architecture my team works on today (microservices, micro-frontends and events on Kubernetes and Azure), so when a technical call gets hard I can make it, or at least ask the right question.',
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
      role: 'Engineering Manager & Software Architect',
      body: 'I manage the team behind a quality management platform for a global food-packaging manufacturer: about ten engineers who report to me, around thirty people when the work crosses into other teams. The job is mostly people and delivery: hiring, goals, performance reviews, career paths, resource allocation and keeping stakeholders aligned on priorities. I designed the system architecture, so I still steer the technical choices and check that what we build fits both the business and the technical requirements.',
      highlights: [
        'Lead about 10 engineers directly and coordinate around 30 across partner teams, owning hiring, goals, performance reviews and career growth.',
        'Hired and onboarded 6 engineers and built the review and growth paths the team runs on today.',
        'Took the platform from a blank page to a pilot live at 5 customer plants, designed to scale to every plant that runs the client\'s packaging lines.',
        'Ship a release every 3 or 4 days on a platform in full development, while long-term features move forward in parallel; I own the roadmap and resource plan with the client\'s stakeholders.',
        'Designed the architecture: microservices, micro-frontends and event-driven integration, cloud native on Kubernetes and Azure.',
      ],
      added: ['a team to grow', 'stakeholders to keep aligned', 'the roadmap'],
      removed: ['most of my own commits'],
    },
    'engineering-java': {
      message: 'feat(java): own every Java project in the Travel BU',
      role: 'Head of Java Development',
      client: 'Alpitour',
      body: 'I was responsible for every Java project in the business unit, about eight at a time with around 25 developers: working with clients, designing the solution end to end, hiring and mentoring the developers. Most of my time went to Alpitour, where I was solution architect and tech lead on both shared and brand-specific platforms, reporting directly to IT leadership. When a project needed extra hands, I still wrote back end and front end code.',
      highlights: [
        'Owned the full Java portfolio of the business unit: about 8 concurrent projects and around 25 developers.',
        'Hired about 10 developers and mentored the team leads running the individual projects.',
        'Solution architect and tech lead at Alpitour on shared and brand-specific platforms, reporting to the client\'s IT leadership.',
        'Wrote back end and front end code myself whenever a delivery needed extra hands.',
      ],
      added: ['hiring and mentoring', 'client ownership'],
      removed: ['one project at a time'],
    },
    'engineering-architect': {
      message: 'feat(arch): design asset management for a cruise fleet',
      role: 'Solution Architect / Business Analyst',
      client: 'Carnival (Costa Crociere), MSC, GNV',
      body: 'Engineering brought me in as a business analyst at Carnival (Costa Crociere) because I knew asset management. I went back to a technical role almost immediately, proposing and then building a cross-brand asset management system. After that I worked on architecture for the rest of the Travel & Hospitality unit, with clients like MSC and GNV.',
      highlights: [
        'Proposed and designed a cross-brand asset management system for Carnival (Costa Crociere), rolled out to more than 20 ships.',
        'Moved from business analyst to solution architect within the first months on the account.',
        'Designed solutions for other cruise and ferry clients in the Travel & Hospitality unit, including MSC and GNV.',
      ],
      added: ['architecture across brands'],
      removed: ["the BA badge (it didn't last)"],
    },
    spectec: {
      message: 'test: bring in test automation, plus a QA department to run it',
      role: 'Senior Software Tester, Test Automation Engineer',
      body: 'I joined as a tester, ended up running the QA department and introduced test automation in the company. It was my first time managing people, even if nobody called it that yet.',
      highlights: [
        'Built and led the QA department, a team of 5 testers.',
        'Brought test automation into the company: about 70% of the regression suite automated, and a full regression run down from two weeks to two days.',
      ],
      added: ['automated test suites', 'a QA department'],
      removed: ['manual regression runs'],
    },
    bhalu: {
      message: 'init: first commit',
      role: 'Software Developer, Consultant, Founder',
      body: 'Right after school I started working as a programmer, mostly on web and mobile apps. I kept studying and trying every technology I could get my hands on, which is how this stack list got so long.',
      highlights: [
        'Delivered more than 30 web and mobile apps for small and mid-sized clients, from requirements to release.',
      ],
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
    people: 'hiring, performance reviews, career development, mentoring, team building',
    delivery: 'roadmap, planning, resource allocation, stakeholder management, Scrum',
    architecture: 'distributed systems, microservices, micro-frontends, event-driven, cloud native',
    cloud: 'Kubernetes, OpenShift, Azure, AWS, GCP',
    backend: '.NET, Java, Spring, Node.js',
    frontend: 'React, Angular, Electron',
    data: 'PostgreSQL, SQL Server, MongoDB, Redis, GraphQL',
    quality: 'test automation, ISTQB Advanced TAE',
    ai: 'agentic AI, AI-assisted software engineering, skills for coding agents',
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
