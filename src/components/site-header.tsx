import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Check, Globe, Menu, Moon, Sun } from 'lucide-react'
import { locales, pagePath, savePreference, useLocale, type Page } from '@/i18n'
import { cn } from '@/lib/utils'
import { organizationUrl } from '@/lib/github'
import { GitHubIcon } from './github-icon'
import { Button } from './ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu'

export function Brand() {
  const locale = useLocale()
  return (
    <Link
      to={pagePath(locale, 'home')}
      className="inline-flex shrink-0 items-center gap-2 text-[1.25rem] font-bold"
      dir="ltr"
    >
      <img
        src="/logo.png"
        alt=""
        width="40"
        height="40"
        className="size-9 rounded-full sm:size-10"
      />
      Glosc AI
    </Link>
  )
}

function LanguageMenu({ page }: { page: Page }) {
  const locale = useLocale()
  const { search, hash } = useLocation()
  return (
    <DropdownMenu dir={locale.dir}>
      <DropdownMenuTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          aria-label={locale.messages.language.label}
          title={`${locale.messages.language.label}: ${locale.name}`}
        >
          <Globe className="size-5" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" sideOffset={10} className="min-w-40 rounded-xl p-1.5">
        {locales.map((item) => (
          <DropdownMenuItem key={item.code} asChild>
            <Link
              to={pagePath(item, page) + search + hash}
              lang={item.code}
              hrefLang={item.code}
              aria-current={item.code === locale.code ? 'true' : undefined}
              onClick={() => savePreference('locale', item.code)}
              className={cn(
                'justify-between rounded-lg px-3 py-2',
                item.code === locale.code && 'font-medium text-primary',
              )}
            >
              <span dir={item.dir}>{item.name}</span>
              {item.code === locale.code && <Check className="text-primary" />}
            </Link>
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

function ThemeButton() {
  const { messages } = useLocale()
  function toggle() {
    const dark = document.documentElement.classList.toggle('dark')
    savePreference('theme', dark ? 'dark' : 'light')
  }
  return (
    <Button
      variant="ghost"
      size="icon"
      aria-label={messages.theme.toggle}
      title={messages.theme.toggle}
      onClick={toggle}
    >
      <Sun className="hidden size-5 dark:block" />
      <Moon className="size-5 dark:hidden" />
    </Button>
  )
}

export function SiteHeader({ page }: { page: Page }) {
  const locale = useLocale()
  const { nav } = locale.messages
  const home = pagePath(locale, 'home')
  const [projectsVisible, setProjectsVisible] = useState(false)
  useEffect(() => {
    const section = document.getElementById('open-source')
    if (!section) return
    const update = () => setProjectsVisible(section.getBoundingClientRect().top <= 110)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [page])

  const links = [
    { name: nav.home, to: home, active: page === 'home' && !projectsVisible },
    { name: nav.openSource, to: home + '#open-source', active: page === 'home' && projectsVisible },
    { name: nav.privacy, to: pagePath(locale, 'privacy'), active: page === 'privacy' },
    { name: nav.terms, to: pagePath(locale, 'terms'), active: page === 'terms' },
  ]

  return (
    <header className="sticky top-0 z-40 border-b bg-background/90 backdrop-blur-xl">
      <div className="wrap flex h-16 items-center justify-between gap-2 lg:h-[72px]">
        <Brand />
        <nav
          aria-label={nav.menu}
          className="hidden h-full items-center gap-6 text-sm font-medium lg:flex xl:gap-9"
        >
          {links.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              aria-current={link.active ? 'location' : undefined}
              className="relative flex h-full items-center text-muted-foreground transition-colors after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:rounded-full hover:text-primary aria-[current=location]:font-semibold aria-[current=location]:text-primary aria-[current=location]:after:bg-primary"
            >
              {link.name}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-0.5 text-foreground/85 sm:gap-2">
          <LanguageMenu page={page} />
          <div className="mx-1 hidden h-4 w-px bg-border sm:block" />
          <ThemeButton />
          <Button variant="ghost" size="icon" className="hidden lg:inline-flex" asChild>
            <a
              href={organizationUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Glosc AI GitHub"
            >
              <GitHubIcon className="size-[19px]" />
            </a>
          </Button>
          <DropdownMenu dir={locale.dir}>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" size="icon" aria-label={nav.menu} className="lg:hidden">
                <Menu className="size-[22px]" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" sideOffset={10} className="min-w-52 rounded-xl p-1.5">
              {links.map((link) => (
                <DropdownMenuItem asChild key={link.to}>
                  <Link
                    to={link.to}
                    aria-current={link.active ? 'location' : undefined}
                    className="rounded-lg p-3 aria-[current=location]:bg-accent aria-[current=location]:text-primary"
                  >
                    {link.name}
                  </Link>
                </DropdownMenuItem>
              ))}
              <DropdownMenuItem asChild>
                <a
                  href={organizationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-lg p-3"
                >
                  <GitHubIcon />
                  GitHub
                </a>
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </div>
    </header>
  )
}
