# CV

My CV, written as a pull request: `feat: hire Davide Maggi`. The commits are my jobs, the checks are my certifications and the files changed are my skills. When you're done reviewing, hit Merge.

- Web: [cv.davidemaggi.dev](https://cv.davidemaggi.dev/) (Italian and English)
- PDF, pull request edition: [Italiano](https://cv.davidemaggi.dev/davide-maggi-cv-it.pdf) · [English](https://cv.davidemaggi.dev/davide-maggi-cv-en.pdf)
- PDF, plain ATS edition: [Italiano](https://cv.davidemaggi.dev/davide-maggi-cv-it-ats.pdf) · [English](https://cv.davidemaggi.dev/davide-maggi-cv-en-ats.pdf)

It ships as a Docker image on the GitHub Container Registry (see [Deploy](#deploy)).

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
npm run dev                       # http://localhost:4321/
```

| Command | What it does |
| --- | --- |
| `npm test` | Data and formatting tests |
| `npm run build` | Builds the site into `dist/` |
| `npm run pdf` | Prints the PDFs and `og.png` into `dist/` (run `build` first) |
| `npm run test:pdf` | Checks both editions of the PDFs the way an ATS reads them: A4, two pages at most, headings alone on their line, no git decoration in the text, no Type 3 fonts |

## Deploy

The site ships as a Docker image. The `Dockerfile` has two stages:

1. `build`, on the Playwright image: runs the tests, builds the site, prints the PDFs and checks them. If any of that fails, the image doesn't build.
2. The final image: unprivileged nginx (`docker/nginx.conf`) serving `dist/` on port 8080. No Node, no Chromium.

`SITE` is the public URL of the site (canonical links, Open Graph tags, the link in the PDF footer). It defaults to `https://cv.davidemaggi.dev`; pass another one at build time if needed:

```sh
docker build --build-arg SITE=https://cv.example.com -t cv .
docker run --rm -p 8080:8080 cv   # http://localhost:8080/
```

Every push to `main` (and every `v*` tag) runs `.github/workflows/docker.yml`, which builds the image and pushes it to `ghcr.io/<owner>/<repo>` with the `latest`, `sha-<commit>` and, for tags, version tags. To build for another URL, set the repository variable `SITE_URL` (Settings, Secrets and variables, Actions, Variables). The package starts out private on GHCR: make it public from its settings page if the server should pull it without logging in.

On the server, `compose.yaml` runs the published image (read-only container, healthcheck, restart on failure):

```sh
docker compose up -d                          # http://localhost:8080/
docker compose pull && docker compose up -d   # update to the latest image
```

`CV_TAG` picks a version (for example `CV_TAG=1.0.0`), `CV_PORT` changes the host port. HTTPS for `cv.davidemaggi.dev` goes in your reverse proxy.

To push by hand instead:

```sh
echo $GITHUB_TOKEN | docker login ghcr.io -u <user> --password-stdin
docker build --build-arg SITE=https://cv.example.com -t ghcr.io/<user>/cv:latest .
docker push ghcr.io/<user>/cv:latest
```

The site is served from the root of its domain. To put it under a sub-path, set `BASE` (for example `BASE=/cv`) in the Dockerfile and adjust `docker/nginx.conf`.
