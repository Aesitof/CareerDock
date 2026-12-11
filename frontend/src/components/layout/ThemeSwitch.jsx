import { Moon, Sun } from 'lucide-react'
import { useState } from 'react'

const THEMES = [
  { value: 'light', label: 'Light', Icon: Sun },
  { value: 'dark', label: 'Dark', Icon: Moon },
]

// index.html sets the starting theme before the first paint, so the page never flashes.
export default function ThemeSwitch() {
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme ?? 'light')

  function choose(value) {
    document.documentElement.setAttribute('data-theme', value)
    localStorage.setItem('careerdock.theme', value)
    setTheme(value)
  }

  return (
    <div className="theme-switch" role="group" aria-label="Theme">
      {THEMES.map(({ value, label, Icon }) => (
        <button
          key={value}
          type="button"
          aria-label={`${label} theme`}
          aria-pressed={theme === value}
          onClick={() => choose(value)}
        >
          <Icon size={16} aria-hidden="true" />
          <span>{label}</span>
        </button>
      ))}
    </div>
  )
}
