import { renderToStaticMarkup } from 'react-dom/server'
import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { App, siteUrl } from './App'
import { locales, pagePath, pages } from './i18n'
import { initialProjects } from './lib/github'

export { siteUrl }
export const routes = locales.flatMap((locale) =>
  pages.map((page) => ({
    path: pagePath(locale, page),
    lang: locale.code,
    dir: locale.dir,
  })),
)

function sitemap(locations: string[]) {
  const urls = new Set<string>()
  for (const location of locations) {
    const url = new URL(location)
    if (url.protocol !== 'https:' && url.protocol !== 'http:') {
      throw new Error(`Invalid sitemap URL: ${location}`)
    }
    url.hash = ''
    urls.add(url.href)
  }

  return [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ...Array.from(urls, (url) => `  <url><loc>${renderToStaticMarkup(url)}</loc></url>`),
    '</urlset>',
    '',
  ].join('\n')
}

export const sitemaps = {
  '/sitemap.xml': sitemap(routes.map((route) => siteUrl + route.path)),
  '/sitemap-projects.xml': sitemap(initialProjects.map((project) => project.homepage)),
}

export async function render(path: string) {
  // Wait for the localized document before extracting the body and hoisted metadata.
  const { prelude } = await prerender(
    <div id="app">
      <StaticRouter location={path}>
        <App />
      </StaticRouter>
    </div>,
  )
  const markup = await new Response(prelude).text()
  const start = markup.indexOf('<div id="app">')
  if (start < 0) throw new Error(`Missing app container for ${path}`)
  return { head: markup.slice(0, start), body: markup.slice(start) }
}
