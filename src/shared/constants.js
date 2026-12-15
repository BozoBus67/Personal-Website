import { createSignal, createEffect, createRoot } from 'solid-js'

const SETTINGS_KEY = 'settings'

const load_settings = () => {
  if (typeof localStorage === 'undefined') return {}
  try {
    const parsed = JSON.parse(localStorage.getItem(SETTINGS_KEY))
    return parsed && typeof parsed === 'object' ? parsed : {}
  } catch {
    return {}
  }
}

const get_default_theme = () => {
  if (typeof window !== 'undefined' && typeof window.matchMedia === 'function') {
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) return 'dark'
  }
  return 'light'
}

const saved = load_settings()

export const themes = {
  light: {
    name: 'light',
    bg: '#ffffff',
    page_bg: 'rgba(50, 160, 240, 0.15)',
    text: '#4a4452',
    text_h: '#08060d',
    border: '#9ca3af',
    code_bg: '#f4f3ec',
    accent: '#aa3bff',
    accent_bg: 'rgba(170, 59, 255, 0.1)',
    accent_border: 'rgba(170, 59, 255, 0.5)',
    hover_bg: '#faf9f3',
    rec_border: '#000000',
    color_scheme: 'light',
  },
  dark: {
    name: 'dark',
    bg: '#313338',
    page_bg: '#313338',
    text: '#d2d6db',
    text_h: '#f2f3f5',
    border: '#55575d',
    code_bg: '#2b2d31',
    accent: '#c084fc',
    accent_bg: 'rgba(192, 132, 252, 0.15)',
    accent_border: 'rgba(192, 132, 252, 0.5)',
    hover_bg: '#3a3c42',
    rec_border: '#FFD700',
    color_scheme: 'dark',
  },
}

export const [themeName, setThemeName] = createSignal(saved.theme ?? get_default_theme())
export const [show_bg_everywhere, set_show_bg_everywhere] = createSignal(saved.show_bg_everywhere ?? false)
export const [show_help_page, set_show_help_page] = createSignal(saved.show_help_page ?? false)
export const [show_all_contacts, set_show_all_contacts] = createSignal(saved.show_all_contacts ?? false)
export const [accordion_mode, set_accordion_mode] = createSignal(saved.accordion_mode ?? true)
const [disclosures, set_disclosures] = createSignal(saved.disclosures ?? {})

createRoot(() => {
  createEffect(() => {
    if (typeof localStorage === 'undefined') return
    localStorage.setItem(SETTINGS_KEY, JSON.stringify({
      theme: themeName(),
      show_bg_everywhere: show_bg_everywhere(),
      show_help_page: show_help_page(),
      show_all_contacts: show_all_contacts(),
      accordion_mode: accordion_mode(),
      disclosures: disclosures(),
    }))
  })
})

export const useTheme = () => themes[themeName()]

export const toggleTheme = () =>
  setThemeName((n) => (n === 'light' ? 'dark' : 'light'))

export const PATHS_WITH_BG = new Set(['/', '/contact', '/help'])

export const [menu_open, set_menu_open] = createSignal(true)

export const [sidebar_width, set_sidebar_width] = createSignal(260)

export const [sidebar_scroll, set_sidebar_scroll] = createSignal(0)

export const is_disclosure_open = (key) => disclosures()[key] ?? false

export const toggle_disclosure = (key) =>
  set_disclosures((m) => {
    const is_open = !!m[key]
    if (is_open) return { ...m, [key]: false }
    return accordion_mode() ? { [key]: true } : { ...m, [key]: true }
  })
