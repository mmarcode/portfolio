import { useTranslations, type Lang, type Translator } from './index'
import { fallbackLang, routes } from './ui'

export function getLangFromUrl(url: URL): Lang {
  const [, segment] = url.pathname.split('/')
  return fallbackLang(segment ?? '')
}

export function useTranslatedPath(lang: Lang) {
  return function translatePath(path: string, targetLang: Lang = lang): string {
    let normalized = path.replace(/^\/+|\/+$/g, '')
    const routeMap = routes[targetLang] as Record<string, string>
    const sortedKeys = Object.keys(routeMap).sort((a, b) => b.length - a.length)

    for (const key of sortedKeys) {
      const value = routeMap[key]
      if (normalized === key) {
        normalized = value
        break
      }
      if (key && normalized.startsWith(`${key}/`)) {
        normalized = `${value}${normalized.substring(key.length)}`
        break
      }
    }

    return normalized ? `/${targetLang}/${normalized}/` : `/${targetLang}/`
  }
}

export function getI18n(url: URL): { lang: Lang; t: Translator; translatePath: (path: string) => string } {
  const lang = getLangFromUrl(url)

  return {
    lang,
    t: useTranslations(lang),
    translatePath: useTranslatedPath(lang),
  }
}
