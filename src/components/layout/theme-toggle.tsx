
import { useEffect, useState } from 'react'
import { Moon, Sun } from '@phosphor-icons/react'

type Theme = 'light' | 'dark'

function applyTheme(theme: Theme) {
  document.documentElement.classList.toggle('dark', theme === 'dark')
  document.documentElement.style.colorScheme = theme

  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute(
      'content',
      theme === 'dark' ? '#0f172a' : '#f8fafc',
    )
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme | null>(null)

  useEffect(() => {
    const saved = localStorage.getItem('theme')
    const prefersDark = window.matchMedia(
      '(prefers-color-scheme: dark)',
    ).matches

    const initial: Theme =
      saved === 'light' || saved === 'dark'
        ? saved
        : prefersDark
          ? 'dark'
          : 'light'

    applyTheme(initial)
    setTheme(initial)
  }, [])

  function toggleTheme() {
    if (!theme) return

    const next: Theme = theme === 'dark' ? 'light' : 'dark'

    applyTheme(next)
    localStorage.setItem('theme', next)
    setTheme(next)
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      disabled={theme === null}
      aria-label={
        theme === 'dark' ? 'Aktifkan mode terang' : 'Aktifkan mode gelap'
      }
      title={theme === 'dark' ? 'Mode terang' : 'Mode gelap'}
      className="flex size-11 shrink-0 items-center justify-center rounded-full border-[0.5px] border-border text-muted transition-colors duration-300 hover:border-accent hover:bg-accent-light hover:text-accent disabled:cursor-wait"
    >
      {theme === 'dark' ? (
        <Sun size={19} weight="regular" />
      ) : (
        <Moon size={19} weight="regular" />
      )}
    </button>
  )
}