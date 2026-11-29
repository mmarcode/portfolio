import type { Lang } from './index'

export const defaultLang = 'en' as const

export const languages = {
  en: 'English',
  es: 'Español',
} as const

export const routes = {
  en: { home: '' },
  es: { home: '' },
} as const

export type SiteLang = keyof typeof languages
export type RouteKey = keyof typeof routes[typeof defaultLang]

export function getOtherLang(lang: Lang): Lang {
  return lang === 'en' ? 'es' : 'en'
}

export function isLang(value: string): value is Lang {
  return value in languages
}

export function fallbackLang(lang: string): Lang {
  return isLang(lang) ? lang : defaultLang
}
