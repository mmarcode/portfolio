import { languages } from './ui'
import type { Lang } from './index'

export function getLangPaths(): Array<{ params: { lang: Lang } }> {
  return Object.keys(languages).map((lang) => ({
    params: { lang: lang as Lang },
  }))
}

export function localizedPath(lang: Lang, path = ''): string {
  const normalized = path.replace(/^\/+|\/+$/g, '')
  return normalized ? `/${lang}/${normalized}/` : `/${lang}/`
}
