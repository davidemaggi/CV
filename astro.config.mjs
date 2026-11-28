import { defineConfig } from 'astro/config'

// Shipped as a Docker image (see Dockerfile) and served from the root of its own domain.
// SITE is the public URL, used for canonical links, Open Graph and the PDF footer: pass it at build time.
// BASE only matters if the site ever lives under a sub-path.
export default defineConfig({
  site: process.env.SITE ?? 'https://cv.davidemaggi.dev',
  base: process.env.BASE ?? '/',
  trailingSlash: 'always',
})
