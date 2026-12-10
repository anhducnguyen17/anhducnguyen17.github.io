import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { createServer, defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const root = dirname(fileURLToPath(import.meta.url))
const SITE_NAME = 'Nguyen Anh Duc'

const escapeHtml = text => text.replace(/[&<>"]/g, char => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[char])

// GitHub Pages only serves files that exist, so after the build write a copy of
// index.html for every route (with its own <title>) plus a 404.html fallback.
// Routes come from src/data/*.js: adding a company or paper adds its page automatically.
function prerenderRoutes() {
  return {
    name: 'prerender-routes',
    apply: 'build',
    async closeBundle() {
      const server = await createServer({
        root, configFile: false, logLevel: 'error', appType: 'custom',
        server: { middlewareMode: true, hmr: false },
        optimizeDeps: { noDiscovery: true, entries: [] },
      })
      try {
        const { workExperiences } = await server.ssrLoadModule('/src/data/workExperience.js')
        const { publications } = await server.ssrLoadModule('/src/data/publications.js')
        const routes = [
          { path: 'work-experience', title: 'Work Experience' },
          ...workExperiences.map(item => ({ path: `work-experience/${item.id}`, title: `${item.name} | Work Experience` })),
          { path: 'publications', title: 'Publications' },
          ...publications.map(item => ({ path: `publications/${item.id}`, title: item.title })),
        ]
        const dist = join(root, 'dist')
        const template = await readFile(join(dist, 'index.html'), 'utf8')
        const withTitle = title => template.replace(/<title>[\s\S]*?<\/title>/, `<title>${escapeHtml(`${title} | ${SITE_NAME}`)}</title>`)
        for (const route of routes) {
          const dir = join(dist, route.path)
          await mkdir(dir, { recursive: true })
          await writeFile(join(dir, 'index.html'), withTitle(route.title))
        }
        await writeFile(join(dist, '404.html'), template)
        console.log(`prerender-routes: wrote ${routes.length} route pages + 404.html`)
      } finally {
        await server.close()
      }
    },
  }
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), prerenderRoutes()],
})
