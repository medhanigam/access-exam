import { useTheme } from '../theme/theme-context.ts'

export function ThemeToggle() {
  const { theme, toggleTheme } = useTheme()
  const isDark = theme === 'dark'

  return (
    <button
      type="button"
      className="button secondary"
      aria-pressed={isDark}
      onClick={toggleTheme}
    >
      {isDark ? 'Use light background' : 'Use dark background'}
    </button>
  )
}
