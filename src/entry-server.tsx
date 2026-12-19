import { prerender } from 'react-dom/static'
import { StaticRouter } from 'react-router-dom'
import { App, siteUrl } from './App'
import { locales, pagePath, pages } from './i18n'

export { siteUrl }
export const routes = locales.flatMap((locale) =>
  pages.map((page) => ({
    path: pagePath(locale, page),
    lang: locale.code,
    dir: locale.dir,
  })),
)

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
