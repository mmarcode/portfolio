import {
  applyTheme,
  getTheme,
  setTheme,
  watchSystemTheme,
  type Theme,
} from './theme'

let listenersAdded = false

const setActive = (element: HTMLElement, active: boolean): void => {
  element.classList.toggle('bg-violet-800', active)
  element.classList.toggle('text-white', active)
  element.classList.toggle('text-neutral-700', !active)
  element.classList.toggle('dark:text-neutral-100', !active)
}

const withoutTransitions = (update: () => void): void => {
  const root = document.documentElement
  root.classList.add('no-transitions')
  update()
  requestAnimationFrame(() => {
    requestAnimationFrame(() => root.classList.remove('no-transitions'))
  })
}

const closeMenus = (): void => {
  document.querySelectorAll('[data-theme-menu], [data-lang-menu]').forEach((menu) => {
    menu.classList.add('hidden')
  })
  document.querySelectorAll('[data-theme-toggle], [data-lang-toggle]').forEach((trigger) => {
    trigger.setAttribute('aria-expanded', 'false')
  })
}

const toggleMenu = (selector: string, menuSelector: string): void => {
  const trigger = document.querySelector<HTMLButtonElement>(selector)
  const menu = document.querySelector<HTMLElement>(menuSelector)
  if (!trigger || !menu) return
  const shouldOpen = menu.classList.contains('hidden')
  closeMenus()
  if (shouldOpen) {
    menu.classList.remove('hidden')
    trigger.setAttribute('aria-expanded', 'true')
  }
}

const syncTheme = (): void => {
  const theme = getTheme()
  document.querySelectorAll<HTMLElement>('[data-theme-icon]').forEach((icon) => {
    icon.classList.toggle('hidden', icon.dataset.themeIcon !== theme)
  })
  document.querySelectorAll<HTMLElement>('[data-theme-menu] [data-theme]').forEach((option) => {
    setActive(option, option.dataset.theme === theme)
  })
}

const syncLanguage = (): void => {
  const search = window.location.search
  const currentLang = window.location.pathname.split('/').filter(Boolean)[0] ?? 'en'
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-menu] [data-lang]').forEach((link) => {
    if (search) {
      const url = new URL(link.href, window.location.origin)
      url.search = search
      link.href = url.pathname + url.search
    }
    const active = link.dataset.lang === currentLang
    setActive(link, active)
    if (active) link.setAttribute('aria-current', 'page')
    else link.removeAttribute('aria-current')
  })
}

const handleClick = (event: MouseEvent): void => {
  const target = event.target
  if (!(target instanceof Element)) return

  if (target.closest('[data-theme-toggle]')) {
    toggleMenu('[data-theme-toggle]', '[data-theme-menu]')
    return
  }

  if (target.closest('[data-lang-toggle]')) {
    toggleMenu('[data-lang-toggle]', '[data-lang-menu]')
    return
  }

  const themeOption = target.closest<HTMLButtonElement>('[data-theme-menu] [data-theme]')
  if (themeOption) {
    const theme = themeOption.dataset.theme as Theme | undefined
    if (theme) {
      withoutTransitions(() => setTheme(theme))
      syncTheme()
      closeMenus()
    }
    return
  }

  if (target.closest('[data-theme-menu], [data-lang-menu]')) return
  closeMenus()
}

const handleKeydown = (event: KeyboardEvent): void => {
  if (event.key === 'Escape') closeMenus()
}

export function mountHeader(): void {
  closeMenus()
  syncTheme()
  syncLanguage()

  if (listenersAdded) return
  document.addEventListener('click', handleClick)
  document.addEventListener('keydown', handleKeydown)
  watchSystemTheme(() => {
    withoutTransitions(() => applyTheme(getTheme()))
    syncTheme()
  })
  listenersAdded = true
}
