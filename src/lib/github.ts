import projects from '@/content/projects.json'

export const organizationUrl = 'https://github.com/Glosc'

const excludedProjects = new Set([
  'GlossMod/gmm-expands',
  'GlossMod/gmm-plug-in',
  'GlossMod/ActionUpdateMod',
  'GlossMod/language',
  'GlossMod/api.glossmod.com',
  'aoe-top/dbsm.aoe.top',
  'aoe-top/mbti.aoe.top',
  'aoe-top/ai.aoe.top',
  'aoe-top/mcp.aoe.top',
  'aoe-top/tkdrz.game.aoe.top',
  'aoe-top/image.aoe.top',
  'aoe-top/cdn.aoe.top',
  'aoe-top/proxy.aoe.top',
])

function isListed(organization: string, name: string) {
  return !excludedProjects.has(`${organization}/${name}`)
}

export type Project = {
  organization: string
  name: string
  description?: string | null
  htmlUrl?: string
  homepage: string
  stars?: number
  language: string | null
}

type OrgRepo = Project & { htmlUrl: string; stars: number }

// The first paint and offline fallback include both product links and public repositories.
export const initialProjects: Project[] = projects.filter((repo) =>
  isListed(repo.organization, repo.name),
)
export const organizations = [...new Set(initialProjects.map((project) => project.organization))]
const projectOrder = new Map(
  initialProjects.map((repo, index) => [repo.htmlUrl ?? repo.homepage, index]),
)

type GithubRepoResponse = {
  name: string
  description: string | null
  html_url: string
  homepage: string | null
  stargazers_count: number
  language: string | null
  private: boolean
  fork: boolean
  archived: boolean
}

function isWebUrl(url: unknown): url is string {
  if (typeof url !== 'string') return false
  try {
    return ['https:', 'http:'].includes(new URL(url).protocol)
  } catch {
    return false
  }
}

async function fetchOrgPublicRepos(organization: string, signal: AbortSignal) {
  const repos = new Map<string, OrgRepo>()
  for (let page = 1; ; page++) {
    const response = await fetch(
      `https://api.github.com/orgs/${organization}/repos?type=public&per_page=100&sort=updated&page=${page}`,
      { signal, headers: { Accept: 'application/vnd.github+json' } },
    )
    if (!response.ok) throw new Error(`GitHub API: ${response.status}`)
    const data: GithubRepoResponse[] = await response.json()
    for (const repo of data) {
      if (repo.private || repo.fork || repo.archived || !isListed(organization, repo.name)) continue
      if (!isWebUrl(repo.homepage) || !isWebUrl(repo.html_url)) continue
      repos.set(repo.html_url, {
        organization,
        name: repo.name,
        description: repo.description,
        htmlUrl: repo.html_url,
        homepage: repo.homepage.trim(),
        stars: repo.stargazers_count,
        language: repo.language,
      })
    }
    if (data.length < 100) break
  }

  // Keep equal-star projects in a stable order as their update times change.
  return [...repos.values()].sort(
    (a, b) =>
      b.stars - a.stars ||
      (projectOrder.get(a.htmlUrl) ?? initialProjects.length) -
        (projectOrder.get(b.htmlUrl) ?? initialProjects.length),
  )
}

export async function fetchProjects(signal: AbortSignal) {
  const results = await Promise.allSettled(
    organizations.map((organization) => fetchOrgPublicRepos(organization, signal)),
  )
  // Preserve the display order and fall back only for the organizations that failed.
  const unavailable: string[] = []
  const projects = results.flatMap((result, index) => {
    const organization = organizations[index]!
    const saved = initialProjects.filter((project) => project.organization === organization)
    if (result.status === 'rejected') {
      unavailable.push(organization)
      return saved
    }

    // Keep standalone products unless a public repository now lists the same website.
    const sites = new Set(result.value.map((repo) => new URL(repo.homepage).href))
    const products = saved.filter(
      (item) => !item.htmlUrl && !sites.has(new URL(item.homepage).href),
    )
    return [...products, ...result.value]
  })
  return { projects, unavailable }
}
