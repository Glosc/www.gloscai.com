import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname } from 'node:path'
import { build } from 'vite'

await build({
  build: {
    ssr: 'src/entry-server.tsx',
    outDir: 'dist-ssr',
    copyPublicDir: false,
  },
})
const { routes, render, siteUrl, sitemaps } = await import('../dist-ssr/entry-server.js')
const template = await readFile('dist/index.html', 'utf8')

for (const { path, lang, dir } of routes) {
  const { head, body } = await render(path)
  const html = template
    .replace('<html lang="zh" dir="ltr">', `<html lang="${lang}" dir="${dir}">`)
    .replace('</head>', () => head + '</head>')
    .replace('<div id="app"></div>', () => body)
  const file = `dist${path}.html`
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, html)
}

// Legacy paths and the Japanese locale alias select the canonical URL in main.tsx.
for (const path of ['privacy', 'terms', 'ja', 'ja/privacy', 'ja/terms', '404']) {
  const file = `dist/${path}.html`
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, template)
}

for (const [path, xml] of Object.entries(sitemaps)) {
  await writeFile(`dist${path}`, xml)
}
await writeFile('dist/robots.txt', `User-agent: *\nAllow: /\nSitemap: ${siteUrl}/sitemap.xml\n`)
console.log(`Pre-rendered ${routes.length} localized pages.`)
