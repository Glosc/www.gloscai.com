import { use, useLayoutEffect } from 'react'
import { Link, Route, Routes, useLocation, useParams } from 'react-router-dom'
import { SiteFooter } from '@/components/site-footer'
import { SiteHeader } from '@/components/site-header'
import { Button } from '@/components/ui/button'
import { locales, pagePath, useLocale, type Page } from '@/i18n'
import { loadLegalDocument, type LegalDocument } from '@/lib/legal'
import { Home } from '@/views/home'
import { Legal } from '@/views/legal'

export const siteUrl = 'https://www.gloscai.com'

function PageMeta({ page, doc }: { page: Page; doc: LegalDocument | null }) {
  const locale = useLocale()
  const { hero, openSource } = locale.messages
  const url = siteUrl + pagePath(locale, page)
  const title = doc ? `${doc.title} · Glosc AI` : `Glosc AI · ${openSource.title}`
  const description = doc
    ? doc.sections.map((item) => item.title.replace(/^\d+\. /, '')).join(' · ')
    : [hero.intro, hero.detail].join(' ')
  return (
    <>
      <title>{title}</title>
      <meta name="description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
      <link rel="canonical" href={url} />
      {locales.map((item) => (
        <link
          key={item.code}
          rel="alternate"
          hrefLang={item.code}
          href={siteUrl + pagePath(item, page)}
        />
      ))}
      <link
        rel="alternate"
        hrefLang="x-default"
        href={siteUrl + (page === 'home' ? '/' : '/' + page)}
      />
    </>
  )
}

function Site({ page }: { page?: Page }) {
  const locale = useLocale()
  const { lang } = useParams()
  const location = useLocation()
  useLayoutEffect(() => {
    document.documentElement.lang = locale.code
    document.documentElement.dir = locale.dir
    const id = location.hash.slice(1)
    const anchor = id && document.getElementById(id)
    if (anchor) anchor.scrollIntoView()
    else window.scrollTo({ top: 0, behavior: 'instant' })
  }, [locale, location])

  const valid = page && lang === locale.path
  const doc = valid && page !== 'home' ? use(loadLegalDocument(page, locale.code)) : null
  return (
    <div id="top" className="flex min-h-screen flex-col">
      {valid ? (
        <PageMeta page={page} doc={doc} />
      ) : (
        <>
          <title>404 · Glosc AI</title>
          <meta name="robots" content="noindex" />
        </>
      )}
      <SiteHeader page={page ?? 'home'} />
      <main className="flex-1">
        {valid ? (
          doc ? (
            <Legal doc={doc} key={page} />
          ) : (
            <Home />
          )
        ) : (
          <div className="wrap flex min-h-[60vh] flex-col items-center justify-center gap-6 text-center">
            <span className="text-7xl font-bold tracking-tight text-primary">404</span>
            <h1 className="text-2xl font-semibold">{locale.messages.missing}</h1>
            <Button asChild>
              <Link to={pagePath(locale, 'home')}>{locale.messages.legal.backHome}</Link>
            </Button>
          </div>
        )}
      </main>
      <SiteFooter />
    </div>
  )
}

export function App() {
  return (
    <Routes>
      <Route path="/:lang">
        <Route index element={<Site page="home" />} />
        <Route path="privacy" element={<Site page="privacy" />} />
        <Route path="terms" element={<Site page="terms" />} />
        <Route path="*" element={<Site />} />
      </Route>
      <Route path="*" element={<Site />} />
    </Routes>
  )
}
