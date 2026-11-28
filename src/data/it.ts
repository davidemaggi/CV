import type { LocaleText } from './text'

const it: LocaleText = {
  meta: {
    title: 'Davide Maggi · Manager & System Architect',
    description: 'Il CV di Davide Maggi, scritto come una pull request. Fai la review, poi mergia.',
  },
  role: 'Manager & System Architect',
  location: 'Rapallo (Genova)',
  phone: 'Su richiesta',
  languages: ['Italiano (madrelingua)', 'Inglese (C2)', 'Francese', 'Spagnolo'],
  prTitle: 'feat: assumere Davide Maggi',
  summary: [
    'Guido il team che sviluppa una piattaforma per la gestione della qualità in Accenture Industry X. Gran parte della mia settimana va a persone e delivery: fissare gli obiettivi, pianificare il lavoro, far crescere chi scrive il codice e mettere d\'accordo gli stakeholder su cosa esce dopo.',
    'Ci sono arrivato dalla strada lunga. Ho passato i primi quindici anni a scrivere e testare codice, poi sono passato a ruoli da architetto e tech lead per aziende del turismo e delle crociere come Carnival, MSC, GNV e Alpitour. L\'architettura su cui lavora oggi il mio team l\'ho disegnata io, quindi quando c\'è una scelta tecnica difficile la so prendere, o almeno so fare la domanda giusta.',
    'Fuori orario continuo a rilasciare: cinque progetti open source finora, da un gestore di port-forward per Kubernetes a una certificate authority self-hosted. Mi tiene onesto quando faccio le code review.',
  ],
  reviews: [
    {
      author: 'davidemaggi',
      badge: 'Autore',
      body: 'Un po\' di contesto che nel diff non si vede. Ho giocato a pallanuoto in Serie A e poi l\'ho arbitrata, che si è rivelato un ottimo allenamento per prendere decisioni impopolari davanti a un pubblico. Sono pilota di droni certificato, viaggio appena posso e ho rivisto Star Wars più volte di quante sia saggio ammettere in un CV.',
    },
    {
      author: 'lint',
      badge: 'Bot',
      body: '1 warning: il candidato sostiene apertamente l\'Impero. Non bloccante. Il loro project management funzionava benissimo, almeno fino al condotto di scarico.',
    },
  ],
  commits: {
    accenture: {
      message: 'feat(team): guidare chi costruisce una piattaforma per la qualità',
      role: 'Manager, System Architect',
      body: 'Gestisco il team che sviluppa una soluzione per la gestione della qualità. Il lavoro è soprattutto persone e delivery: obiettivi, pianificazione, crescita del team e stakeholder allineati su priorità e risultati. L\'architettura del sistema l\'ho progettata io, quindi continuo a indirizzare le scelte tecniche e a controllare che quello che costruiamo stia in piedi sia per il business che per la tecnica.',
      added: ['un team da far crescere', 'stakeholder da tenere allineati', 'la roadmap'],
      removed: ['gran parte dei miei commit'],
    },
    'engineering-java': {
      message: 'feat(java): responsabile di tutti i progetti Java della BU Travel',
      role: 'Head of Java Development, Travel, Hospitality & Logistics',
      client: 'Alpitour',
      body: 'Rispondevo di tutti i progetti Java della business unit: rapporto con il cliente, design completo della soluzione, selezione e mentoring degli sviluppatori. La maggior parte del tempo l\'ho passata su Alpitour, come solution architect e tech lead su piattaforme sia trasversali che di brand, riportando direttamente al top management IT. Quando un progetto aveva bisogno di mani, scrivevo ancora codice back end e front end.',
      added: ['selezione e mentoring', 'responsabilità sul cliente'],
      removed: ['un progetto alla volta'],
    },
    'engineering-architect': {
      message: 'feat(arch): progettare l\'asset management di una flotta di crociere',
      role: 'Solution Architect / Business Analyst',
      client: 'Carnival (Costa Crociere), MSC, GNV',
      body: 'Engineering mi ha preso come business analyst in Carnival (Costa Crociere) per la mia esperienza nell\'asset management. Sono tornato a un ruolo tecnico quasi subito, proponendo e poi sviluppando un sistema di asset management trasversale ai brand. Dopo mi sono occupato di architettura per il resto della business unit Travel & Hospitality, con clienti come MSC e GNV.',
      added: ['architettura su più brand'],
      removed: ['il badge da BA (è durato poco)'],
    },
    spectec: {
      message: 'test: introdurre la test automation, e un reparto QA che la gestisca',
      role: 'Senior Software Tester, Test Automation Engineer',
      body: 'Sono entrato come tester, ho finito per gestire il dipartimento QA e ho portato la test automation in azienda. È stata la prima volta che gestivo persone, anche se nessuno lo chiamava ancora così.',
      added: ['suite di test automatici', 'un reparto QA'],
      removed: ['regressioni fatte a mano'],
    },
    bhalu: {
      message: 'init: primo commit',
      role: 'Programmatore, consulente, fondatore',
      body: 'Finita la scuola ho cominciato subito a lavorare come programmatore, soprattutto su web e mobile. Ho continuato a studiare e a provare qualsiasi tecnologia mi capitasse sotto mano, ed è per questo che la lista degli stack è così lunga.',
      added: ['un sacco di codice'],
      removed: [],
    },
  },
  checkGroups: {
    leadership: 'Leadership e business',
    ai: 'AI e dati',
    testing: 'Software testing',
    cloud: 'Cloud',
    data: 'Database e API',
  },
  files: {
    people: 'crescita del team, selezione, mentoring',
    delivery: 'obiettivi, pianificazione, stakeholder, Scrum',
    architecture: 'microservizi, micro-frontend, sistemi a eventi',
    cloud: 'Kubernetes, OpenShift, Azure, AWS, GCP',
    backend: '.NET, Java, Spring, Node.js',
    frontend: 'React, Angular, Electron',
    data: 'PostgreSQL, SQL Server, MongoDB, Redis, GraphQL',
    quality: 'test automation, ISTQB Advanced TAE',
    ai: 'agentic AI, skill per agenti di coding',
    meetings: 'effetto collaterale della promozione',
    friday: 'eliminato. Prego.',
  },
  projects: {
    hodor: 'Tiene la porta dei tuoi cluster Kubernetes. Port-forward salvati e condivisibili.',
    queuecumber: 'Inspector desktop per il traffico di RabbitMQ e Kafka.',
    kamino: 'Sync self-hosted per Obsidian che non butta via niente.',
    conrad: 'Certificate authority self-hosted con server ACME integrato.',
    spellbook: 'Skill pronte per gli agenti AI di coding. Un comando, qualsiasi agente.',
  },
}

export default it
