import type { Page } from '@/i18n'

export type LegalDocument = {
  title: string
  updated: string
  sections: { id: string; title: string }[]
  html: string
}

const documents = import.meta.glob<LegalDocument>('../content/legal/*.md', {
  query: '?legal',
  import: 'default',
})

// React's use() must receive the same promise across render attempts.
const cache = new Map<string, Promise<LegalDocument>>()

export function loadLegalDocument(page: Exclude<Page, 'home'>, language: string) {
  const path = `../content/legal/${page}.${language}.md`
  const cached = cache.get(path)
  if (cached) return cached

  const load = documents[path]
  if (!load) throw new Error(`Missing legal document: ${path}`)
  const document = load()
  cache.set(path, document)
  return document
}
