/// <reference types="vite-ssg" />
import { existsSync } from 'node:fs'
import { writeFile } from 'node:fs/promises'
import { fileURLToPath, URL } from 'node:url'

import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import vueDevTools from 'vite-plugin-vue-devtools'

import { productions } from './src/data/productions.ts'

// Netlify sets URL to the site's primary domain during builds.
const SITE_URL = (process.env.URL ?? 'http://localhost:4173').replace(/\/$/, '')
const HAS_RESUME_PDF = existsSync('public/ben-schulzke-resume.pdf')

let renderedRoutes: string[] = []

// https://vite.dev/config/
export default defineConfig({
  plugins: [vue(), vueDevTools()],
  resolve: {
    alias: {
      '@': fileURLToPath(new URL('./src', import.meta.url)),
    },
  },
  define: {
    __SITE_URL__: JSON.stringify(SITE_URL),
    __HAS_RESUME_PDF__: JSON.stringify(HAS_RESUME_PDF),
  },
  ssgOptions: {
    dirStyle: 'flat',
    formatting: 'minify',
    includedRoutes(paths) {
      // /404 renders to 404.html, which Netlify serves for unknown URLs; it stays out of the sitemap.
      const staticPaths = paths.filter((p) => !p.includes(':') && p !== '/404')
      const productionPaths = productions.map((p) => `/productions/${p.slug}`)
      renderedRoutes = [...staticPaths, ...productionPaths]
      return [...renderedRoutes, '/404']
    },
    async onFinished() {
      const urls = renderedRoutes
        .map((p) => `  <url><loc>${SITE_URL}${p === '/' ? '/' : p}</loc></url>`)
        .join('\n')
      await writeFile(
        'dist/sitemap.xml',
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
      )
      await writeFile(
        'dist/robots.txt',
        `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`,
      )
    },
  },
})
