import { ArrowUp } from 'lucide-react'
import { Link } from 'react-router-dom'
import { pagePath, useLocale } from '@/i18n'
import { organizationUrl } from '@/lib/github'
import { Brand } from './site-header'

export function SiteFooter() {
  const locale = useLocale()
  const { nav, footer } = locale.messages
  return (
    <footer id="footer" className="border-t bg-muted/55 py-9 text-muted-foreground sm:py-11">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-5 text-sm">
          <div className="text-foreground">
            <Brand />
          </div>
          <nav className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link to={pagePath(locale, 'home') + '#open-source'}>{nav.openSource}</Link>
            <Link to={pagePath(locale, 'privacy')}>{nav.privacy}</Link>
            <Link to={pagePath(locale, 'terms')}>{nav.terms}</Link>
            <a href={organizationUrl} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            <Link to="#top" className="inline-flex items-center gap-1.5">
              {footer.backToTop}
              <ArrowUp className="size-4" />
            </Link>
          </nav>
        </div>
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
          <span>{footer.rights.replace('{year}', String(new Date().getFullYear()))}</span>
          <a lang="zh" href="https://beian.miit.gov.cn/" target="_blank" rel="noopener noreferrer">
            沪ICP备2026003781号-1
          </a>
          <a
            lang="zh"
            href="http://www.beian.gov.cn/portal/registerSystemInfo?recordcode=31011202022083"
            target="_blank"
            rel="noopener noreferrer"
          >
            沪公网安备31011202022083号
          </a>
          <span lang="zh" dir="ltr">
            EDI：沪B2-20261133
          </span>
        </div>
        <section className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-6 text-xs leading-6">
          <h2 className="font-semibold text-foreground">{footer.friends}</h2>
          <a href="https://www.aoe.top/" target="_blank" rel="noopener noreferrer">
            {locale.code === 'zh' ? '小莫个人站' : 'XiaoMo'}
          </a>
          <a href="https://www.glossmod.com/" target="_blank" rel="noopener noreferrer">
            {locale.code === 'zh' ? 'Mod 客栈' : 'GlossMod'}
          </a>
        </section>
      </div>
    </footer>
  )
}
