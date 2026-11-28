import type { LocaleText } from './text'

const en: LocaleText = {
  meta: {
    title: 'Davide Maggi · Engineering Manager & Software Architect',
    description: "Davide Maggi's CV, written as a pull request. Review it, then merge.",
  },
  role: 'Engineering Manager & Software Architect',
  location: 'Rapallo (Genoa), Italy',
  languages: ['Italian (native)', 'English (C2)', 'French (B1)', 'Spanish (B1)'],
  education: 'High school diploma in Accounting and Computer Programming (Ragioniere Programmatore), ITC Fortunio Liceti, Rapallo, 2006',
  prTitle: 'feat: hire Davide Maggi',
  summary: [
    'Engineering manager with 20+ years in software. At Accenture Industry X I lead about ten engineers directly, out of around thirty people in total once you count the cross-team work, on a quality management platform for Tetra Pak. Most of my week goes to people and delivery: hiring, goals, performance reviews, career paths, the roadmap and keeping stakeholders aligned on what ships next.',
    'I got here the long way. I started out writing code, then built and ran a QA department, then moved into architecture and tech lead roles for travel and cruise companies like Carnival, MSC, GNV and Alpitour. I designed the architecture my team works on today (microservices, micro-frontends and events on Kubernetes and Azure), so when a technical call gets hard I can make it, or at least ask the right question.',
    "Off the clock I still ship: five open source projects so far, from a Kubernetes port-forward manager to a self-hosted certificate authority. It keeps my code reviews honest.",
  ],
  ats: {
    summary: [
      'Engineering Manager and Software Architect with 20+ years of experience in software development, software architecture and technical leadership across the industrial, travel and maritime sectors.',
      'At Accenture Industry X, on a quality management platform for Tetra Pak, I lead a team of about 10 engineers directly and coordinate cross-team work involving around 30 people in total, with responsibility for people management, hiring, performance management, talent development, delivery, resource planning and stakeholder management.',
      'Specialized in distributed systems, microservices, micro-frontends, event-driven architecture and cloud-native platforms on Kubernetes and Azure. Author of five open source projects.',
    ],
    interests: 'Former Italian Serie A water polo player and referee. Certified drone pilot. Travel and science fiction.',
    projects: {
      hodor: 'Desktop app to manage, save and share Kubernetes port-forwards.',
      queuecumber: 'Desktop tool to inspect RabbitMQ and Kafka traffic.',
      kamino: 'Self-hosted Obsidian sync server that keeps the full version history.',
      conrad: 'Self-hosted certificate authority with a built-in ACME server.',
      spellbook: 'Library of reusable skills for AI coding agents, installed with one command.',
    },
  },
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
      body: 'I manage the team behind a quality management platform for Tetra Pak: about ten engineers who report to me, out of around thirty people in total when the work crosses into other teams. The job is mostly people and delivery: hiring, goals, performance reviews, career paths, resource allocation and keeping stakeholders aligned on priorities. I designed the system architecture, so I still steer the technical choices and check that what we build fits both the business and the technical requirements.',
      highlights: [
        'Lead about 10 engineers directly, within a group of around 30 people across teams; responsible for hiring, goals, performance management and talent development.',
        'Hired and onboarded 6 engineers and set up the performance review and career growth paths the team uses today.',
        'Own the roadmap and resource planning with the client\'s stakeholders.',
      ],
      client: 'Tetra Pak',
      added: ['a team to grow', 'stakeholders to keep aligned'],
      removed: ['most of my own commits'],
    },
    'accenture-architect': {
      message: 'feat(arch): design a quality management platform from scratch',
      role: 'Software Architect & Tech Lead',
      body: 'I joined to design a quality management platform for Tetra Pak and led it technically from the first architecture sketches to the pilot in 5 plants: microservices, micro-frontends and event-driven integration, cloud-native on Kubernetes and Azure. Alongside the architecture I ran the technical side of delivery, with releases every 3 or 4 days and the long-term features moving in parallel.',
      highlights: [
        'Led the platform from initial design to a pilot deployment at 5 customer plants, designed to scale to every plant running Tetra Pak packaging lines.',
        'Set the technical strategy and architecture: microservices, micro-frontends and event-driven integration, cloud-native on Kubernetes and Azure, delivered through CI/CD pipelines.',
        'Established a release cadence of every 3 or 4 days while supporting long-term feature development.',
      ],
      client: 'Tetra Pak',
      added: ['an architecture from scratch', 'the roadmap'],
      removed: ['legacy constraints'],
    },
    'engineering-java': {
      message: 'feat(java): own every Java project in the Travel BU',
      role: 'Head of Java Development',
      client: 'Alpitour',
      body: 'I was responsible for every Java project in the business unit, about eight at a time with around 25 developers: working with clients, designing the solution end to end, hiring and mentoring the developers. Most of my time went to Alpitour, where I was solution architect and tech lead on both shared and brand-specific platforms, reporting directly to IT leadership. When a project needed extra hands, I still wrote backend and frontend code.',
      highlights: [
        'Owned the full Java portfolio of the business unit: about 8 concurrent projects and around 25 developers.',
        'Hired approximately 10 developers and mentored the team leads responsible for individual projects.',
        'Solution architect and tech lead at Alpitour on shared and brand-specific platforms, reporting to the client\'s IT leadership.',
        'Contributed directly to backend and frontend development to support project delivery.',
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
    people: 'engineering management, performance management, talent development, hiring, mentoring',
    delivery: 'stakeholder management, resource management, roadmap planning, Software Development Life Cycle (SDLC), cross-functional leadership, Agile, Scrum',
    architecture: 'technical strategy, technical governance, distributed systems, microservices, micro-frontends, event-driven architecture, cloud-native architecture, domain-driven design (DDD), Command Query Responsibility Segregation (CQRS), event sourcing, API design',
    cloud: 'Kubernetes, OpenShift, Azure, AWS, GCP, CI/CD, DevOps',
    backend: '.NET, Java, Spring, Node.js',
    frontend: 'React, Angular, Electron',
    data: 'PostgreSQL, SQL Server, MongoDB, Redis, GraphQL',
    quality: 'engineering excellence, technical debt management, test automation, ISTQB Advanced TAE',
    ai: 'agentic AI, spec-driven development, AI-assisted software engineering, skills for coding agents',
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
