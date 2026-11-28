# CV "Pull Request" Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Bilingual (IT/EN) CV styled as a pull request, published as a static site on GitHub Pages with generated A4 PDFs.

**Architecture:** Astro static site. One typed data module per locale feeds both the web page (tabbed PR view) and a print view. A Node script uses Playwright to print the print views to PDF. A GitHub Action builds, generates PDFs and deploys to Pages.

**Tech Stack:** Astro 5+, TypeScript, plain CSS (custom properties), Vitest, Playwright, GitHub Actions.

## Global Constraints

- Languages: IT and EN, identical structure; `/` redirects by browser language, fallback EN.
- Target: tech management roles; summary leads with people/delivery, architecture as strength.
- No GitHub logo or assets; original palette, type and icons.
- Repo is public `davidemaggi/CV` → Pages at `https://davidemaggi.github.io/CV/`, so `base: '/CV'`.
- Email `me@davidemaggi.dev`; phone "on request".
- Alpitour 2020–2022 = client followed for Engineering, not separate employment.
- PDF: A4, max 2 pages per locale, selectable text.
- All copy (IT and EN) passes through the humanizer skill.
- JS on the web page limited to tabs, merge panel, easter eggs; page usable without JS.

## File Structure

```
astro.config.mjs            base '/CV', site, static output
package.json                scripts: dev, build, test, pdf, e2e
src/data/types.ts           CvData type (single contract)
src/data/it.ts, en.ts       content
src/data/index.ts           getCv(locale), LOCALES
src/data/cv.test.ts         data integrity tests (vitest)
src/i18n/ui.ts              UI strings (tab labels, buttons) per locale
src/styles/global.css       tokens, base, PR chrome
src/styles/print.css        A4 print layout
src/components/PrHeader.astro
src/components/Tabs.astro
src/components/Conversation.astro
src/components/Commits.astro
src/components/Checks.astro
src/components/FilesChanged.astro
src/components/MergeBox.astro
src/components/LangSwitch.astro
src/scripts/app.ts          tabs, merge panel, confetti, git-log easter egg
src/layouts/Base.astro
src/pages/index.astro       language redirect
src/pages/[lang]/index.astro
src/pages/[lang]/print.astro
public/avatar.jpg, public/icons/*
scripts/pdf.mjs             build-served dist → PDFs
tests/e2e.spec.ts           playwright smoke: tabs, merge, PDF page count
.github/workflows/deploy.yml
README.md
```

## Data contract (`src/data/types.ts`)

```ts
export type Locale = 'it' | 'en'
export interface Commit {
  id: string; sha: string; message: string; company: string; role: string
  start: string; end: string | null   // 'YYYY-MM'
  body: string; added: string[]; removed: string[]; stack: string[]
  client?: string
}
export interface Check { name: string; issuer: string; date: string }
export interface CheckGroup { id: string; label: string; checks: Check[] }
export interface FileChange { path: string; additions: number; deletions: number; note: string }
export interface Project { name: string; repo: string; tagline: string; stack: string[] }
export interface Review { author: string; badge: string; body: string }
export interface CvData {
  locale: Locale
  meta: { title: string; description: string }
  person: { name: string; role: string; location: string; email: string; phone: string; avatar: string
    links: { label: string; href: string; handle: string }[]; languages: string[] }
  pr: { title: string; number: number; branch: string; target: string }
  summary: string[]
  highlights: string[]
  reviews: Review[]
  commits: Commit[]          // newest first
  checkGroups: CheckGroup[]
  files: FileChange[]
  projects: Project[]
}
```

---

### Task 1: Scaffold + data contract + content

**Files:** package.json, astro.config.mjs, tsconfig.json, .gitignore, src/data/*, vitest config.

- [ ] Init Astro (minimal), add vitest, playwright as dev deps.
- [ ] Write `src/data/cv.test.ts`: both locales export same commit ids/order, same check counts per group, total checks = 24, Alpitour commit has `client` and no separate employment, every commit has `start <= end`, email is `me@davidemaggi.dev`.
- [ ] Run `npx vitest run` → FAIL (modules missing).
- [ ] Write types, `it.ts`, `en.ts` from davidemaggi.dev resources; run humanizer on all copy.
- [ ] Run `npx vitest run` → PASS. Commit.

### Task 2: Web page (PR view)

**Files:** layouts, components, styles/global.css, pages/[lang]/index.astro, pages/index.astro, i18n/ui.ts, scripts/app.ts.

- [ ] Build components rendering `CvData`; sections are anchors `#conversation #commits #checks #files`, tabs progressively enhanced.
- [ ] Merge button opens contact panel + confetti; `g l` keypress / console shows `git log --oneline`.
- [ ] `npm run build` → no errors. Screenshots desktop/mobile IT/EN via Playwright, inspect, iterate on design. Commit.

### Task 3: Print view + PDF

**Files:** pages/[lang]/print.astro, styles/print.css, scripts/pdf.mjs.

- [ ] Write e2e test: generated PDFs exist, each ≤ 2 pages, text contains name.
- [ ] Implement print page and `pdf.mjs` (start `astro preview`, print `/CV/{lang}/print/` with `format: 'A4', printBackground: true`, write to `dist/` and `public/`).
- [ ] `npm run pdf` then e2e → PASS. Inspect PDFs visually. Commit.

### Task 4: Deploy + README

**Files:** .github/workflows/deploy.yml, README.md.

- [ ] Workflow: checkout, setup-node 22, `npm ci`, `npx playwright install --with-deps chromium`, `npm test`, `npm run build`, `npm run pdf`, upload-pages-artifact `dist`, deploy-pages.
- [ ] README: what it is, how to edit data, run, build PDFs, enable Pages (Settings → Pages → GitHub Actions).
- [ ] Commit (push only on user request).
