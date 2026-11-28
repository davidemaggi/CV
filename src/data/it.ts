import type { LocaleText } from './text'

const it: LocaleText = {
  meta: {
    title: 'Davide Maggi · Engineering Manager & Software Architect',
    description: 'Il CV di Davide Maggi, scritto come una pull request. Fai la review, poi mergia.',
  },
  role: 'Engineering Manager & Software Architect',
  location: 'Rapallo (Genova)',
  languages: ['Italiano (madrelingua)', 'Inglese (C2)', 'Francese (B1)', 'Spagnolo (B1)'],
  education: 'Diploma di Ragioniere Programmatore, ITC Fortunio Liceti, Rapallo, 2006',
  prTitle: 'feat: assumere Davide Maggi',
  summary: [
    'Engineering manager con più di 20 anni nel software. In Accenture Industry X guido una decina di ingegneri in modo diretto, su una trentina di persone in tutto se conto le attività con gli altri team, su una piattaforma per la gestione della qualità per Tetra Pak. Gran parte della mia settimana va a persone e delivery: selezione, obiettivi, valutazioni, percorsi di crescita, roadmap e stakeholder allineati su cosa esce dopo.',
    'Ci sono arrivato dalla strada lunga. Ho cominciato scrivendo codice, poi ho creato e guidato un reparto QA, poi sono passato a ruoli da architetto e tech lead per aziende del turismo e delle crociere come Carnival, MSC, GNV e Alpitour. L\'architettura su cui lavora oggi il mio team l\'ho disegnata io (microservizi, micro-frontend ed eventi su Kubernetes e Azure), quindi quando c\'è una scelta tecnica difficile la so prendere, o almeno so fare la domanda giusta.',
    'Fuori orario continuo a rilasciare: cinque progetti open source finora, da un gestore di port-forward per Kubernetes a una certificate authority self-hosted. Mi tiene onesto quando faccio le code review.',
  ],
  ats: {
    summary: [
      'Engineering Manager e Software Architect con oltre 20 anni di esperienza nello sviluppo software, nella progettazione architetturale e nella leadership tecnica nei settori industriale, turistico e marittimo.',
      'In Accenture Industry X, su una piattaforma per la gestione della qualità per Tetra Pak, guido direttamente un team di circa 10 ingegneri e coordino attività trasversali che coinvolgono circa 30 professionisti in totale, con responsabilità di people management, selezione, performance management, sviluppo delle competenze, delivery, pianificazione delle risorse e stakeholder management.',
      'Specializzato in sistemi distribuiti, microservizi, micro-frontend, architetture event-driven e piattaforme cloud-native basate su Kubernetes e Azure. Autore di cinque progetti open source.',
    ],
    interests: 'Ex giocatore di pallanuoto in Serie A ed ex arbitro. Pilota di droni certificato. Appassionato di viaggi e fantascienza.',
    projects: {
      hodor: 'App desktop per gestire, salvare e condividere i port-forward Kubernetes.',
      queuecumber: 'Strumento desktop di ispezione del traffico RabbitMQ e Kafka.',
      kamino: 'Server di sincronizzazione self-hosted per Obsidian con conservazione dello storico.',
      conrad: 'Certificate authority self-hosted con server ACME integrato.',
      spellbook: 'Libreria di skill riutilizzabili per agenti AI di coding, installabili con un comando.',
    },
  },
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
      role: 'Engineering Manager & Software Architect',
      body: 'Gestisco il team che sviluppa una piattaforma per la gestione della qualità per Tetra Pak: una decina di ingegneri che riportano a me, su una trentina di persone in tutto quando il lavoro coinvolge altri team. Il lavoro è soprattutto persone e delivery: selezione, obiettivi, valutazioni, percorsi di crescita, allocazione delle risorse e stakeholder allineati sulle priorità. L\'architettura del sistema l\'ho progettata io, quindi continuo a indirizzare le scelte tecniche e a controllare che quello che costruiamo stia in piedi sia per il business che per la tecnica.',
      highlights: [
        'Guido direttamente circa 10 ingegneri, su un gruppo di circa 30 persone tra più team; responsabile di selezione, obiettivi, performance management e sviluppo delle competenze.',
        'Ho selezionato e inserito 6 ingegneri e definito i percorsi di valutazione e crescita che il team usa oggi.',
        'Gestisco roadmap e pianificazione delle risorse con gli stakeholder del cliente.',
      ],
      client: 'Tetra Pak',
      added: ['un team da far crescere', 'stakeholder da tenere allineati'],
      removed: ['gran parte dei miei commit'],
    },
    'accenture-architect': {
      message: 'feat(arch): progettare da zero una piattaforma per la qualità',
      role: 'Software Architect & Tech Lead',
      body: 'Sono entrato per progettare una piattaforma per la gestione della qualità per Tetra Pak e l\'ho guidata sul piano tecnico dai primi schizzi dell\'architettura al pilota in 5 stabilimenti: microservizi, micro-frontend e integrazione event-driven, cloud-native su Kubernetes e Azure. Insieme all\'architettura seguivo il lato tecnico della delivery, con rilasci ogni 3 o 4 giorni e le feature di lungo periodo portate avanti in parallelo.',
      highlights: [
        'Ho guidato la piattaforma dalla progettazione iniziale al deployment pilota in 5 stabilimenti di clienti, pensata per scalare su ogni impianto con linee di confezionamento Tetra Pak.',
        'Ho definito strategia tecnica e architettura: microservizi, micro-frontend e integrazione event-driven, cloud-native su Kubernetes e Azure, con pipeline CI/CD.',
        'Ho impostato una cadenza di rilascio ogni 3 o 4 giorni, portando avanti in parallelo lo sviluppo delle feature di lungo periodo.',
      ],
      client: 'Tetra Pak',
      added: ['un\'architettura da zero', 'la roadmap'],
      removed: ['vincoli legacy'],
    },
    'engineering-java': {
      message: 'feat(java): responsabile di tutti i progetti Java della BU Travel',
      role: 'Head of Java Development',
      client: 'Alpitour',
      body: 'Rispondevo di tutti i progetti Java della business unit, circa otto in parallelo con circa 25 sviluppatori: rapporto con il cliente, design completo della soluzione, selezione e mentoring degli sviluppatori. La maggior parte del tempo l\'ho passata su Alpitour, come solution architect e tech lead su piattaforme sia trasversali che di brand, riportando direttamente al top management IT. Quando un progetto aveva bisogno di mani, scrivevo ancora codice backend e frontend.',
      highlights: [
        'Responsabile dell\'intero portafoglio Java della business unit: circa 8 progetti in parallelo e circa 25 sviluppatori.',
        'Ho selezionato circa 10 sviluppatori e fatto da mentor ai team lead responsabili dei singoli progetti.',
        'Solution architect e tech lead in Alpitour su piattaforme trasversali e di brand, a riporto diretto del top management IT del cliente.',
        'Contributo diretto allo sviluppo backend e frontend a supporto delle consegne.',
      ],
      added: ['selezione e mentoring', 'responsabilità sul cliente'],
      removed: ['un progetto alla volta'],
    },
    'engineering-architect': {
      message: 'feat(arch): progettare l\'asset management di una flotta di crociere',
      role: 'Solution Architect / Business Analyst',
      client: 'Carnival (Costa Crociere), MSC, GNV',
      body: 'Engineering mi ha preso come business analyst in Carnival (Costa Crociere) per la mia esperienza nell\'asset management. Sono tornato a un ruolo tecnico quasi subito, proponendo e poi sviluppando un sistema di asset management trasversale ai brand. Dopo mi sono occupato di architettura per il resto della business unit Travel & Hospitality, con clienti come MSC e GNV.',
      highlights: [
        'Ho proposto e progettato un sistema di asset management trasversale ai brand per Carnival (Costa Crociere), distribuito su più di 20 navi.',
        'Da business analyst a solution architect nei primi mesi sul cliente.',
        'Ho disegnato soluzioni per altri clienti crociere e traghetti della business unit Travel & Hospitality, tra cui MSC e GNV.',
      ],
      added: ['architettura su più brand'],
      removed: ['il badge da BA (è durato poco)'],
    },
    spectec: {
      message: 'test: introdurre la test automation, e un reparto QA che la gestisca',
      role: 'Senior Software Tester, Test Automation Engineer',
      body: 'Sono entrato come tester, ho finito per gestire il dipartimento QA e ho portato la test automation in azienda. È stata la prima volta che gestivo persone, anche se nessuno lo chiamava ancora così.',
      highlights: [
        'Ho creato e guidato il dipartimento QA, un team di 5 tester.',
        'Ho portato la test automation in azienda: circa il 70% delle regressioni automatizzato, e un ciclo completo sceso da due settimane a due giorni.',
      ],
      added: ['suite di test automatici', 'un reparto QA'],
      removed: ['regressioni fatte a mano'],
    },
    bhalu: {
      message: 'init: primo commit',
      role: 'Sviluppatore software, consulente, fondatore',
      body: 'Finita la scuola ho cominciato subito a lavorare come programmatore, soprattutto su web e mobile. Ho continuato a studiare e a provare qualsiasi tecnologia mi capitasse sotto mano, ed è per questo che la lista degli stack è così lunga.',
      highlights: [
        'Più di 30 app web e mobile consegnate a piccole e medie aziende, dai requisiti al rilascio.',
      ],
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
    people: 'engineering management, performance management, sviluppo dei talenti, selezione, mentoring',
    delivery: 'stakeholder management, gestione delle risorse, pianificazione della roadmap, Software Development Life Cycle (SDLC), leadership cross-funzionale, Agile, Scrum',
    architecture: 'strategia tecnica, technical governance, sistemi distribuiti, microservizi, micro-frontend, architetture event-driven, architettura cloud-native, domain-driven design (DDD), Command Query Responsibility Segregation (CQRS), event sourcing, API design',
    cloud: 'Kubernetes, OpenShift, Azure, AWS, GCP, CI/CD, DevOps',
    backend: '.NET, Java, Spring, Node.js',
    frontend: 'React, Angular, Electron',
    data: 'PostgreSQL, SQL Server, MongoDB, Redis, GraphQL',
    quality: 'engineering excellence, gestione del debito tecnico, test automation, ISTQB Advanced TAE',
    ai: 'agentic AI, spec-driven development, sviluppo software assistito da AI, skill per agenti di coding',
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
