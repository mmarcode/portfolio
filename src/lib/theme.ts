export type Theme = 'system' | 'light' | 'dark'

export const THEME_STORAGE_KEY = 'theme'

const themes: Theme[] = ['system', 'light', 'dark']

const isTheme = (value: string | null): value is Theme =>
  value !== null && themes.includes(value as Theme)

const prefersDark = (): boolean =>
  window.matchMedia('(prefers-color-scheme: dark)').matches

export function getTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_STORAGE_KEY)
    if (isTheme(stored)) return stored
  } catch {
    return 'system'
  }
  return 'system'
}

export function resolveTheme(theme: Theme): 'light' | 'dark' {
  return theme === 'system' ? (prefersDark() ? 'dark' : 'light') : theme
}

export function applyTheme(theme: Theme): void {
  const root = document.documentElement
  const resolved = resolveTheme(theme)
  root.classList.toggle('dark', resolved === 'dark')
  root.dataset.theme = theme
  root.style.setProperty('color-scheme', resolved)
}

export function setTheme(theme: Theme): void {
  applyTheme(theme)
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme)
  } catch {
    return
  }
}

export function watchSystemTheme(callback: () => void): void {
  window
    .matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', () => {
      if (getTheme() === 'system') callback()
    })
}

export const themeInitScript = `(() => {
  try {
    const stored = localStorage.getItem('${THEME_STORAGE_KEY}');
    const theme = ['system', 'light', 'dark'].includes(stored) ? stored : 'system';
    const dark = theme === 'dark' || (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
    const root = document.documentElement;
    root.classList.toggle('dark', dark);
    root.dataset.theme = theme;
    root.style.setProperty('color-scheme', dark ? 'dark' : 'light');
  } catch {
    document.documentElement.classList.toggle('dark', window.matchMedia('(prefers-color-scheme: dark)').matches);
  }
})();`
