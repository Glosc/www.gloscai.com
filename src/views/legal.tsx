import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, CalendarDays, ChevronDown, List } from 'lucide-react'
import { pagePath, useLocale } from '@/i18n'
import type { LegalDocument } from '@/lib/legal'

export function Legal({ doc }: { doc: LegalDocument }) {
  const locale = useLocale()
  const { legal } = locale.messages
  const [active, setActive] = useState(doc.sections[0]?.id)
  const mobileIndex = useRef<HTMLDetailsElement>(null)
  useEffect(() => {
    const headings = doc.sections.map(({ id }) => document.getElementById(id)!)
    function update() {
      const atEnd = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2
      const current = atEnd
        ? headings.at(-1)
        : headings.filter((item) => item.getBoundingClientRect().top <= 145).at(-1)
      setActive(current?.id ?? headings[0]?.id)
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [doc])

  const index = (
    <nav aria-label={legal.contents} className="legal-index">
      {doc.sections.map((section) => (
        <Link
          key={section.id}
          to={'#' + section.id}
          aria-current={active === section.id ? 'location' : undefined}
          onClick={() => {
            if (mobileIndex.current) mobileIndex.current.open = false
          }}
        >
          {section.title}
        </Link>
      ))}
    </nav>
  )

  return (
    <div className="wrap max-w-[1090px] pt-8 pb-20 lg:pt-12 lg:pb-28">
      <Link
        to={pagePath(locale, 'home')}
        className="mb-8 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary lg:mb-11"
      >
        <ArrowLeft className="size-4 rtl:rotate-180" />
        {legal.backHome}
      </Link>
      <div className="grid gap-7 lg:grid-cols-[260px_minmax(0,730px)] lg:gap-20">
        <aside className="sticky top-28 hidden max-h-[calc(100svh-8rem)] self-start overflow-y-auto lg:block">
          <h2 className="mb-4 ps-4 text-sm font-semibold text-muted-foreground">
            {legal.contents}
          </h2>
          {index}
        </aside>
        <div className="min-w-0">
          <article lang={locale.code} dir={locale.dir}>
            <div className="mb-7 border-b pb-7">
              <h1 className="wrap-anywhere text-2xl font-bold leading-tight hyphens-auto min-[360px]:text-[28px] sm:text-[32px] lg:text-[40px]">
                {doc.title}
              </h1>
              <p className="mt-3 flex items-center gap-2 text-xs text-muted-foreground min-[360px]:text-sm">
                <CalendarDays className="size-4 shrink-0" />
                {doc.updated}
              </p>
            </div>
            <details ref={mobileIndex} className="group mb-7 rounded-xl border p-4 lg:hidden">
              <summary className="flex cursor-pointer list-none items-center gap-2 text-sm font-semibold">
                <List className="size-4" />
                {legal.contents}
                <ChevronDown className="ms-auto size-4 group-open:rotate-180" />
              </summary>
              <div className="pt-4">{index}</div>
            </details>
            <div className="legal-prose" dangerouslySetInnerHTML={{ __html: doc.html }} />
          </article>
        </div>
      </div>
    </div>
  )
}
