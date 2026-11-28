# CV

My CV, written as a pull request: `feat: hire Davide Maggi`. The commits are my jobs, the checks are my certifications and the files changed are my skills. When you're done reviewing, hit Merge.

- Web: [davidemaggi.github.io/CV](https://davidemaggi.github.io/CV/) (Italian and English)
- PDF, pull request edition: [Italiano](https://davidemaggi.github.io/CV/davide-maggi-cv-it.pdf) · [English](https://davidemaggi.github.io/CV/davide-maggi-cv-en.pdf)
- PDF, plain ATS edition: [Italiano](https://davidemaggi.github.io/CV/davide-maggi-cv-it-ats.pdf) · [English](https://davidemaggi.github.io/CV/davide-maggi-cv-en-ats.pdf)

Tip: on the web version, press `g` then `l`.

## How it's built

It's an [Astro](https://astro.build) static site with no framework on the client, just one small script for the tabs, the merge animation and the git log easter egg. Without JavaScript you still get the whole page.

The content lives in `src/data/`:

- `shared.ts` holds what doesn't change between languages: dates, stacks, certifications, projects.
- `it.ts` and `en.ts` hold the copy.

The tests check that the two languages stay in sync, so a job added to one and forgotten in the other fails the build.

The PDFs aren't hand-made. `scripts/pdf.mjs` opens the A4 print views in headless Chromium and prints them, in two editions per language: the pull request one (`/it/print/`, `/en/print/`) with the band, photo and git decoration, and a plain one (`/it/print-ats/`, `/en/print-ats/`) with no photo and no decoration, for portals and conservative parsers. Both show the outcomes of each role as bullet points (`highlights` in the locale files) and leave out the minor certifications (`minor: true` in `src/data/shared.ts`); the web keeps all of them. The same script screenshots the social preview image.

The print view is laid out for ATS parsers first: one column, plain section headings, role, dates and company on their own lines, static fonts (Chromium turns variable fonts into Type 3, which some older ATS can't read). The pull request decoration (git commands, commit hashes, the "Open" pill) is drawn as glyph outlines by `src/components/Outline.astro`, so it shows up in the PDF but not in the text a parser extracts.

## Running it

```sh
npm install
npx playwright install chromium   # first time only, for the PDFs
npm run dev                       # http://localhost:4321/CV/
```

| Command | What it does |
| --- | --- |
| `npm test` | Data and formatting tests |
| `npm run build` | Builds the site into `dist/` |
| `npm run pdf` | Prints the PDFs and `og.png` into `dist/` (run `build` first) |
| `npm run test:pdf` | Checks both editions of the PDFs the way an ATS reads them: A4, two pages at most, headings alone on their line, no git decoration in the text, no Type 3 fonts |

## Deploy

Every push to `main` runs `.github/workflows/deploy.yml`, which tests, builds, prints the PDFs and publishes everything to GitHub Pages.

One-time setup: in the repo settings, under **Pages**, set the source to **GitHub Actions**.

The site is served under `/CV/`. To use a custom domain or a different repo name, set the `SITE` and `BASE` environment variables in the workflow, for example `BASE=/` with a `CNAME`.
