import { useParams } from 'react-router-dom'
import ar from '@/locales/ar.json'
import de from '@/locales/de.json'
import en from '@/locales/en.json'
import es from '@/locales/es.json'
import fr from '@/locales/fr.json'
import ja from '@/locales/ja.json'
import ko from '@/locales/ko.json'
import pt from '@/locales/pt.json'
import ru from '@/locales/ru.json'
import zh from '@/locales/zh.json'

export const locales = [
  { code: 'zh', name: '简体中文', messages: zh },
  { code: 'en', name: 'English', messages: en },
  { code: 'ja', name: '日本語', messages: ja },
  { code: 'ko', name: '한국어', messages: ko },
  { code: 'fr', name: 'Français', messages: fr },
  { code: 'de', name: 'Deutsch', messages: de },
  { code: 'es', name: 'Español', messages: es },
  { code: 'ru', name: 'Русский', messages: ru },
  { code: 'pt', name: 'Português', messages: pt },
  { code: 'ar', name: 'العربية', messages: ar },
].map((item) => ({
  ...item,
  path: item.code === 'ja' ? 'jp' : item.code,
  dir: item.code === 'ar' ? ('rtl' as const) : ('ltr' as const),
}))

export const pages = ['home', 'privacy', 'terms'] as const
export type Page = (typeof pages)[number]
export type Locale = (typeof locales)[number]

export function pagePath(locale: Locale, page: Page) {
  return `/${locale.path}${page === 'home' ? '' : '/' + page}`
}

export function useLocale() {
  const { lang } = useParams()
  return locales.find((item) => item.path === lang) ?? locales[0]!
}

export function savePreference(key: 'locale' | 'theme', value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // Browser privacy settings can disable storage.
  }
}

function preferredLocale() {
  let stored: string | null = null
  try {
    stored = localStorage.getItem('locale')
  } catch {
    // Use the browser's language settings.
  }
  for (const language of [stored, ...navigator.languages, navigator.language]) {
    const code = language?.split('-')[0]?.toLowerCase()
    const locale = locales.find((item) => item.code === code || item.path === code)
    if (locale) return locale
  }
  return locales[0]!
}

// Old bookmarks (including their anchors) still lead to the same document.
export function localizeEntryUrl() {
  let path = location.pathname.replace(/\/+$/, '') || '/'
  if (['/', '/privacy', '/terms'].includes(path)) {
    path = '/' + preferredLocale().path + (path === '/' ? '' : path)
  }
  path = path.replace(/^\/ja(?=\/|$)/, '/jp')
  if (path !== location.pathname) {
    history.replaceState(history.state, '', path + location.search + location.hash)
  }
}
