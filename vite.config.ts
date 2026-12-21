import { fileURLToPath, URL } from 'node:url'
import { defineConfig, type Plugin } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import MarkdownIt from 'markdown-it'

// Compile the local documents once. Only the rendered content ships to the browser.
function legalDocuments(): Plugin {
  const md = new MarkdownIt({ html: false, linkify: true })
  return {
    name: 'glosc-legal',
    enforce: 'pre',
    transform(source, id) {
      if (!id.endsWith('.md?legal')) return
      const [heading, updated, ...body] = source.trim().split(/\r?\n\r?\n/)
      if (!heading?.startsWith('# ') || !updated || !body.length) {
        throw new Error(`Expected a title, update date and body in ${id}`)
      }
      const tokens = md.parse(body.join('\n\n'), {})
      const sections: { id: string; title: string }[] = []
      for (const [index, token] of tokens.entries()) {
        if (token.type !== 'heading_open' || token.tag !== 'h2') continue
        const anchor = `section-${sections.length + 1}`
        token.attrSet('id', anchor)
        sections.push({ id: anchor, title: tokens[index + 1]!.content })
      }
      const html = md.renderer.render(tokens, md.options, {})
      return `export default ${JSON.stringify({ title: heading.slice(2), updated, sections, html })}`
    },
  }
}

function devSitemaps(): Plugin {
  return {
    name: 'glosc-sitemaps',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        const path = req.url?.split('?')[0]
        if (path !== '/sitemap.xml' && path !== '/sitemap-projects.xml') return next()
        try {
          const { sitemaps } = await server.ssrLoadModule('/src/entry-server.tsx')
          res.setHeader('Content-Type', 'application/xml; charset=utf-8')
          res.end(sitemaps[path])
        } catch (error) {
          next(error)
        }
      })
    },
  }
}

export default defineConfig({
  plugins: [legalDocuments(), devSitemaps(), react(), tailwindcss()],
  build: {
    rollupOptions: {
      output: {
        // Keep library code cacheable across project snapshot and translation updates.
        manualChunks(id) {
          if (id.includes('/node_modules/')) return 'vendor'
        },
      },
    },
  },
  resolve: {
    alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) },
  },
})
