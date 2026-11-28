# CV "Pull Request": design

## Obiettivo
CV di Davide Maggi originale e condivisibile, pensato per ruoli da manager tech (Engineering Manager, Head of, Director). Bilingue IT/EN. Due output: sito web su GitHub Pages e PDF scaricabile.

## Concept
Il CV è una pull request: `feat: hire Davide Maggi`, da `davidemaggi` verso `your-team:main`, stato Open.
Estetica ispirata alle PR ma originale: palette, tipografia e icone proprie, nessun logo o asset GitHub.

Tab:
- **Conversation** (default): header con avatar, nome, ruolo, location. Summary orientato al management (persone, delivery, stakeholder; architettura come punto di forza). Commenti "review" con interessi e personalità (pallanuoto Serie A giocatore e arbitro, pilota di droni certificato, Star Wars, viaggi, pizza). Box "All checks passed" e bottone **Merge pull request** che apre il pannello contatti (email, LinkedIn, GitHub, blog, download PDF).
- **Commits**: carriera dal 2006 a oggi, un commit per ruolo con messaggio, periodo, azienda, descrizione breve e mini-diff (`+` / `-`) di cosa è cambiato.
- **Checks**: certificazioni come CI check verdi, raggruppate per Leadership/Personale, AI, Testing, Cloud, Database.
- **Files changed**: skill/stack come file modificati con barre +/−, più i progetti open source (Hodor, QueueCumber, Kamino, Conrad, spellbook) con link al repo.

Easter egg leggeri: coriandoli al Merge, un comando/scorciatoia nascosta che mostra un `git log --oneline` della carriera. Nessuna dipendenza pesante.

## Contenuti
Fonte: `../davidemaggi.dev/src/desktop/resources/` (about, calendar, certManager, projects, profile).
- Alpitour (2020–2022) ha le stesse date di Head of Java @ Engineering: va presentato come cliente seguito per Engineering in quel periodo, non come impiego separato.
- Email: `davide.maggi@proton.me`. Telefono: `+39 351 573 1316`.
- Tono informale e umano come sul sito; tutti i testi IT ed EN passano dalla skill humanizer.

## Architettura
- **Astro** statico, JS minimo (solo tab, pannello merge, easter egg).
- **Dati**: `src/data/types.ts`, `src/data/it.ts`, `src/data/en.ts`. Unica fonte per web e PDF.
- **Rotte**: `/` (redirect in base alla lingua del browser, fallback EN), `/it/`, `/en/`, `/it/print/`, `/en/print/`.
- **Web**: le tab sono sezioni della stessa pagina (ancore `#conversation`, `#commits`, `#checks`, `#files`), funziona anche senza JS. Responsive fino a mobile.
- **Print**: vista dedicata con lo stesso concept, A4, massimo 2 pagine, testo selezionabile (leggibile da ATS), tutte le sezioni visibili in sequenza.
- **PDF**: script Node con Playwright che builda, serve `dist/`, stampa `/it/print/` e `/en/print/` in `public/davide-maggi-cv-{it,en}.pdf` (e in `dist/`).
- **Deploy**: GitHub Action su push a `main`: install, build, genera PDF, pubblica su GitHub Pages. `base` configurabile per il path del repo.

## Verifica
- Build Astro senza errori.
- Screenshot Playwright di `/it/`, `/en/` desktop e mobile, controllati a occhio.
- PDF generati: 2 pagine per lingua, testo estraibile.

## Fuori scope
Analytics, CMS, dominio custom (si aggiunge dopo con CNAME se serve).
