import en from './en.json'
import es from './es.json'
import { defaultLang } from './ui'

export const translations = { en, es } as const

export type Lang = keyof typeof translations
export type TranslationKeys = keyof (typeof translations)['en']
export type Translator = (key: TranslationKeys) => string

export function useTranslations(lang: Lang): Translator {
  const dict: Record<string, string> = translations[lang] ?? translations[defaultLang]

  return function translate(key: TranslationKeys): string {
    return dict[key] ?? translations[defaultLang][key] ?? key
  }
}
