import { Link } from 'react-router-dom'
import { ArrowDown, ArrowUpRight, Network, ShieldCheck, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { GitHubIcon } from '@/components/github-icon'
import { ProjectDirectory } from '@/components/project-directory'
import { useLocale } from '@/i18n'
import { organizationUrl } from '@/lib/github'

const icons = [Sparkles, Network, ShieldCheck]

export function Home() {
  const {
    messages: { hero },
  } = useLocale()
  return (
    <>
      <section className="hero">
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <h1 dir="ltr">
              Glosc <span className="text-primary">AI</span>
            </h1>
            <p>
              {hero.intro} <span>{hero.detail}</span>
            </p>
            <div className="hero-actions">
              <Button asChild size="lg">
                <Link to="#open-source">
                  {hero.ctaProducts}
                  <ArrowDown className="size-[18px]" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline">
                <a href={organizationUrl} target="_blank" rel="noopener noreferrer" dir="ltr">
                  <GitHubIcon className="size-[18px]" />
                  GitHub
                  <ArrowUpRight className="size-[17px] text-muted-foreground" />
                </a>
              </Button>
            </div>
            <ul className="principles">
              {icons.map((Icon, i) => (
                <li key={i}>
                  <Icon aria-hidden="true" />
                  {hero.capabilities[i]}
                </li>
              ))}
            </ul>
          </div>
          <div className="hero-art" aria-hidden="true" />
        </div>
      </section>
      <ProjectDirectory />
    </>
  )
}
