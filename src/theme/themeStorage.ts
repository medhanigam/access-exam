export type Theme = 'light' | 'dark'

const THEME_KEY = 'access-exam-theme'

export function loadTheme(): Theme {
  try {
    const stored = localStorage.getItem(THEME_KEY)
    if (stored === 'dark' || stored === 'light') return stored
  } catch {
    // Use the default light background.
  }
  return 'light'
}

export function saveTheme(theme: Theme): void {
  try {
    localStorage.setItem(THEME_KEY, theme)
  } catch {
    // The choice still applies for this page view.
  }
}
