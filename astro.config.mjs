import { defineConfig } from 'astro/config'

// Published at https://davidemaggi.github.io/CV/. Override with SITE / BASE for a custom domain.
export default defineConfig({
  site: process.env.SITE ?? 'https://davidemaggi.github.io',
  base: process.env.BASE ?? '/CV',
  trailingSlash: 'always',
})
