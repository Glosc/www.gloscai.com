import { useState } from 'react'
import {
  Activity,
  Apple,
  AudioLines,
  BookOpen,
  Bot,
  Boxes,
  Cat,
  ChartNoAxesCombined,
  Check,
  ChevronDown,
  Database,
  ExternalLink,
  Film,
  Gamepad2,
  Globe,
  Image,
  Languages,
  Lightbulb,
  LockKeyhole,
  MessagesSquare,
  Newspaper,
  Orbit,
  Package,
  RotateCw,
  Search,
  SearchX,
  SlidersHorizontal,
  Sparkles,
  Star,
  Wrench,
  X,
  type LucideIcon,
} from 'lucide-react'
import { useLocale } from '@/i18n'
import { useRemoteData } from '@/hooks/use-remote-data'
import { fetchProjects, initialProjects, organizations, type Project } from '@/lib/github'
import { cn } from '@/lib/utils'
import { GitHubIcon } from './github-icon'
import { Button } from './ui/button'
import { Card, CardDescription, CardFooter } from './ui/card'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from './ui/dropdown-menu'
import { Input } from './ui/input'

const projectIcons = new Map<string, [LucideIcon, string]>([
  ['Glosc/Glosc GEO', [ChartNoAxesCombined, 'from-teal-400 to-blue-600']],
  ['Glosc/LingFlow', [Languages, 'from-sky-400 via-blue-500 to-blue-700']],
  ['Glosc/Glosc-Copilot', [Sparkles, 'from-violet-400 via-violet-500 to-indigo-700']],
  ['Glosc/VoxFlow', [AudioLines, 'from-orange-300 via-orange-500 to-red-500']],
  ['Glosc/WeaveFlux', [Film, 'from-fuchsia-400 to-purple-700']],
  ['Glosc/Glosc-Images', [Image, 'from-rose-400 to-pink-600']],
  ['Glosc/Can-I-do-it', [Lightbulb, 'from-teal-400 to-teal-700']],
  ['Glosc/Glosc-Chat', [MessagesSquare, 'from-blue-400 to-indigo-600']],
  ['Glosc/Glosc-Nutri', [Apple, 'from-green-400 to-emerald-600']],
  ['Glosc/Glosc-2FA', [LockKeyhole, 'from-cyan-400 to-sky-700']],
  ['Glosc/glosc-cat', [Cat, 'from-amber-400 to-orange-600']],
  ['Glosc/Glosc-bot', [Bot, 'from-slate-500 to-slate-800']],
  ['Glosc/www.gloscai.com', [Globe, 'from-blue-400 to-blue-700']],
  ['GlossMod/Gloss-Mod-Manager', [Gamepad2, 'from-indigo-400 to-blue-700']],
  ['GlossMod/UnityScriptTrainer', [Boxes, 'from-slate-500 to-slate-800']],
  ['GlossMod/RDR2NativeTrainer', [SlidersHorizontal, 'from-red-400 to-red-700']],
  ['GlossMod/nativedb', [Database, 'from-amber-400 to-orange-600']],
  ['AgentMods/Agent-Mod-Manager', [Bot, 'from-emerald-400 to-teal-700']],
  ['aoe-top/rocom.aoe.top', [Gamepad2, 'from-amber-400 to-orange-600']],
  ['aoe-top/wiki.aoe.top', [BookOpen, 'from-sky-400 to-blue-700']],
  ['aoe-top/tools.aoe.top', [Wrench, 'from-blue-400 to-indigo-600']],
  ['aoe-top/blog.aoe.top', [Newspaper, 'from-emerald-400 to-teal-700']],
  ['aoe-top/status.aoe.top', [Activity, 'from-green-400 to-emerald-600']],
  ['aoe-top/www.aoe.top', [Globe, 'from-cyan-400 to-sky-700']],
  ['aoe-top/tarot.aoe.top', [Orbit, 'from-indigo-400 to-violet-700']],
])

const languages = new Map([
  ['TypeScript', '#3178c6'],
  ['Vue', '#36b780'],
  ['Dart', '#00b4ab'],
  ['Swift', '#f05138'],
  ['Go', '#00add8'],
  ['Kotlin', '#a36cf7'],
  ['C#', '#299530'],
  ['C++', '#f34b7d'],
  ['JavaScript', '#e5bd25'],
  ['Rust', '#dd8659'],
  ['Python', '#3572a5'],
  ['HTML', '#e34c26'],
])

function fullName(project: Project) {
  return `${project.organization}/${project.name}`
}

function ProjectCard({ project, description }: { project: Project; description: string }) {
  const {
    messages: { openSource: t },
  } = useLocale()
  const { name, organization, homepage, htmlUrl, stars, language } = project
  const [Icon, gradient] = projectIcons.get(fullName(project)) ?? [
    Package,
    'from-slate-500 to-slate-700',
  ]
  return (
    <Card className="project-card group">
      <div className="flex items-center gap-3.5">
        <div className={cn('project-icon bg-linear-to-br', gradient)}>
          <Icon className="size-6" aria-hidden="true" />
        </div>
        <h3 className="min-w-0 flex-1 text-[17px] leading-snug font-semibold transition-colors group-hover:text-primary">
          <a
            href={homepage}
            target="_blank"
            rel="noopener noreferrer"
            className="wrap-anywhere after:absolute after:inset-0 after:rounded-2xl"
          >
            <bdi>{name}</bdi>
          </a>
        </h3>
        {stars !== undefined && (
          <span className="flex shrink-0 items-center gap-1.5 text-[13px] font-medium text-muted-foreground tabular-nums">
            <Star className="size-[15px]" />
            {stars}
          </span>
        )}
      </div>
      <CardDescription dir="auto" className="mt-4 mb-5 flex-1 text-sm leading-6">
        {description}
      </CardDescription>
      <CardFooter className="justify-between gap-2 border-t p-0 pt-3">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[13px] font-medium text-muted-foreground">
          {language && (
            <span className="inline-flex items-center gap-2" dir="ltr">
              <span
                className="size-2.5 rounded-full"
                style={{ backgroundColor: languages.get(language) ?? '#8290a9' }}
              />
              {language}
            </span>
          )}
          {htmlUrl ? (
            <a
              href={`https://github.com/${organization}`}
              target="_blank"
              rel="noopener noreferrer"
              className="relative z-10 hover:text-primary"
            >
              <bdi>{organization}</bdi>
            </a>
          ) : (
            <span className="inline-flex items-center gap-2">
              <Globe className="size-4" />
              <bdi>{new URL(homepage).hostname}</bdi>
            </span>
          )}
        </div>
        <div className="relative z-10 -me-1.5 flex gap-1 text-muted-foreground">
          {htmlUrl && (
            <Button variant="ghost" size="icon-sm" asChild>
              <a
                href={htmlUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={fullName(project) + ' · ' + t.viewRepo}
                title={t.viewRepo}
              >
                <GitHubIcon className="size-[17px]" />
              </a>
            </Button>
          )}
          <Button variant="ghost" size="icon-sm" asChild>
            <a
              href={homepage}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={(htmlUrl ? fullName(project) : name) + ' · ' + t.visit}
              title={t.visit}
            >
              <ExternalLink className="size-[17px]" />
            </a>
          </Button>
        </div>
      </CardFooter>
    </Card>
  )
}

export function ProjectDirectory() {
  const { messages, dir } = useLocale()
  const t = messages.openSource
  const { data, status, retry } = useRemoteData(fetchProjects, {
    projects: initialProjects,
    unavailable: [],
  })
  const [query, setQuery] = useState('')
  const [language, setLanguage] = useState('')
  const [organization, setOrganization] = useState('')
  const available = [
    ...new Set(data.projects.map((repo) => repo.language).filter((lang): lang is string => !!lang)),
  ].sort()
  const selected = available.includes(language) ? language : ''
  const term = query.trim().toLowerCase()
  const descriptions: Record<string, string> = messages.projects
  const results = data.projects
    .filter((project) => !organization || project.organization === organization)
    .map((project) => ({
      project,
      description: descriptions[fullName(project)] ?? project.description ?? '',
    }))
    .filter(
      ({ project, description }) =>
        (!selected || project.language === selected) &&
        [fullName(project), project.homepage, description, project.description, project.language]
          .join(' ')
          .toLowerCase()
          .includes(term),
    )

  return (
    <section
      id="open-source"
      className="min-h-[calc(100svh-20rem)] border-t"
      aria-labelledby="directory-title"
    >
      <div className="wrap py-9 sm:py-12 lg:pb-[76px]">
        <div className="mb-4 flex flex-col justify-between gap-5 md:flex-row md:items-center">
          <div className="flex items-center gap-3">
            <h2 id="directory-title" className="text-2xl font-bold lg:text-[28px]">
              {t.title}
            </h2>
            <span
              className="rounded-full bg-muted px-2.5 py-0.5 text-sm font-semibold text-muted-foreground tabular-nums"
              aria-live="polite"
            >
              {results.length}
            </span>
          </div>
          <div className="flex min-w-0 items-center gap-2.5 md:shrink-0">
            <div className="relative min-w-0 flex-1 md:w-60">
              <Search className="pointer-events-none absolute start-3.5 top-1/2 size-[17px] -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder={t.search}
                aria-label={t.search}
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                className="h-[42px] min-w-0 rounded-[10px] border-input ps-10 pe-9 shadow-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <Button
                  variant="ghost"
                  size="icon-sm"
                  className="absolute end-1.5 top-1/2 -translate-y-1/2 text-muted-foreground"
                  onClick={() => setQuery('')}
                  aria-label={t.clear}
                >
                  <X />
                </Button>
              )}
            </div>
            <DropdownMenu dir={dir}>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="outline"
                  className="h-[42px] min-w-30 justify-between gap-3 rounded-[10px] border-input px-3.5! shadow-none"
                >
                  {selected || t.all}
                  <ChevronDown className="size-4 text-muted-foreground" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-44 rounded-xl p-1.5">
                {['', ...available].map((item) => (
                  <DropdownMenuItem
                    key={item}
                    onSelect={() => setLanguage(item)}
                    className={cn('rounded-lg px-3 py-2', selected === item && 'text-primary')}
                  >
                    {item && (
                      <span
                        className="size-2 rounded-full"
                        style={{ backgroundColor: languages.get(item) ?? '#8290a9' }}
                      />
                    )}
                    {item || t.all}
                    {selected === item && <Check className="ms-auto text-primary" />}
                  </DropdownMenuItem>
                ))}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>
        <div
          role="group"
          aria-label={t.organizations}
          className="mb-6 flex flex-wrap justify-between border-b text-xs font-medium sm:justify-start sm:gap-7 sm:text-sm"
        >
          {['', ...organizations].map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={item === organization}
              onClick={() => setOrganization(item)}
              className="-mb-px border-b-2 border-transparent py-3 text-muted-foreground transition-colors hover:text-primary focus-visible:outline-2 aria-pressed:border-primary aria-pressed:text-primary"
            >
              {item || t.allOrganizations}
            </button>
          ))}
        </div>
        {results.length ? (
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3 xl:gap-6">
            {results.map(({ project, description }) => (
              <ProjectCard
                project={project}
                description={description}
                key={project.htmlUrl ?? project.homepage}
              />
            ))}
          </div>
        ) : (
          <div className="flex min-h-52 flex-col items-center justify-center gap-4 rounded-2xl border border-dashed text-center text-muted-foreground">
            <SearchX className="size-7" />
            <p role="status">{data.projects.length ? t.none : t.empty}</p>
            {!!data.projects.length && (
              <Button
                variant="outline"
                onClick={() => {
                  setQuery('')
                  setLanguage('')
                  setOrganization('')
                }}
              >
                {t.clear}
              </Button>
            )}
          </div>
        )}
        {(status === 'error' || (status === 'ready' && data.unavailable.length > 0)) && (
          <div
            role="status"
            className="mt-6 flex flex-wrap items-center justify-center gap-2 text-sm text-muted-foreground"
          >
            <span>
              {data.unavailable.length > 0 && <bdi>{data.unavailable.join(', ')}: </bdi>}
              {t.error}
            </span>
            <Button variant="link" size="sm" onClick={retry}>
              <RotateCw />
              {messages.retry}
            </Button>
          </div>
        )}
      </div>
    </section>
  )
}
