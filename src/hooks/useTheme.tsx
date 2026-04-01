import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'

type Mode = 'light' | 'dark'

export interface ColorPalette {
  id: string
  name: string
  primary: string
  primaryLight: string
  primaryDark: string
  primary50: string
  primary100: string
  primary200: string
  primary500: string
  primary600: string
  primary700: string
  accent: string
  preview: string // tailwind class for the swatch
}

export const palettes: ColorPalette[] = [
  {
    id: 'violet', name: 'Violet', preview: 'bg-violet-500',
    primary: '#7c3aed', primaryLight: '#8b5cf6', primaryDark: '#6d28d9',
    primary50: '#f5f3ff', primary100: '#ede9fe', primary200: '#ddd6fe',
    primary500: '#8b5cf6', primary600: '#7c3aed', primary700: '#6d28d9',
    accent: '#f43f5e',
  },
  {
    id: 'blue', name: 'Blue', preview: 'bg-blue-500',
    primary: '#2563eb', primaryLight: '#3b82f6', primaryDark: '#1d4ed8',
    primary50: '#eff6ff', primary100: '#dbeafe', primary200: '#bfdbfe',
    primary500: '#3b82f6', primary600: '#2563eb', primary700: '#1d4ed8',
    accent: '#f43f5e',
  },
  {
    id: 'emerald', name: 'Emerald', preview: 'bg-emerald-500',
    primary: '#059669', primaryLight: '#10b981', primaryDark: '#047857',
    primary50: '#ecfdf5', primary100: '#d1fae5', primary200: '#a7f3d0',
    primary500: '#10b981', primary600: '#059669', primary700: '#047857',
    accent: '#f59e0b',
  },
  {
    id: 'rose', name: 'Rose', preview: 'bg-rose-500',
    primary: '#e11d48', primaryLight: '#f43f5e', primaryDark: '#be123c',
    primary50: '#fff1f2', primary100: '#ffe4e6', primary200: '#fecdd3',
    primary500: '#f43f5e', primary600: '#e11d48', primary700: '#be123c',
    accent: '#7c3aed',
  },
  {
    id: 'amber', name: 'Amber', preview: 'bg-amber-500',
    primary: '#d97706', primaryLight: '#f59e0b', primaryDark: '#b45309',
    primary50: '#fffbeb', primary100: '#fef3c7', primary200: '#fde68a',
    primary500: '#f59e0b', primary600: '#d97706', primary700: '#b45309',
    accent: '#7c3aed',
  },
  {
    id: 'cyan', name: 'Cyan', preview: 'bg-cyan-500',
    primary: '#0891b2', primaryLight: '#06b6d4', primaryDark: '#0e7490',
    primary50: '#ecfeff', primary100: '#cffafe', primary200: '#a5f3fc',
    primary500: '#06b6d4', primary600: '#0891b2', primary700: '#0e7490',
    accent: '#f43f5e',
  },
  {
    id: 'slate', name: 'Slate', preview: 'bg-slate-500',
    primary: '#475569', primaryLight: '#64748b', primaryDark: '#334155',
    primary50: '#f8fafc', primary100: '#f1f5f9', primary200: '#e2e8f0',
    primary500: '#64748b', primary600: '#475569', primary700: '#334155',
    accent: '#7c3aed',
  },
  {
    id: 'indigo', name: 'Indigo', preview: 'bg-indigo-500',
    primary: '#4f46e5', primaryLight: '#6366f1', primaryDark: '#4338ca',
    primary50: '#eef2ff', primary100: '#e0e7ff', primary200: '#c7d2fe',
    primary500: '#6366f1', primary600: '#4f46e5', primary700: '#4338ca',
    accent: '#f43f5e',
  },
]

interface ThemeContextType {
  mode: Mode
  toggleMode: () => void
  palette: ColorPalette
  setPalette: (id: string) => void
  // legacy compat
  theme: Mode
  toggle: () => void
}

const ThemeContext = createContext<ThemeContextType>({
  mode: 'light', toggleMode: () => {},
  palette: palettes[0], setPalette: () => {},
  theme: 'light', toggle: () => {},
})

function applyPalette(p: ColorPalette, dark: boolean) {
  const root = document.documentElement
  root.style.setProperty('--color-primary', p.primary)
  root.style.setProperty('--color-primary-light', p.primaryLight)
  root.style.setProperty('--color-primary-dark', p.primaryDark)
  root.style.setProperty('--color-primary-500', p.primary500)
  root.style.setProperty('--color-primary-600', p.primary600)
  root.style.setProperty('--color-accent', p.accent)

  if (dark) {
    root.style.setProperty('--color-primary-50', `${p.primary}1f`)
    root.style.setProperty('--color-primary-100', `${p.primary}2e`)
    root.style.setProperty('--color-primary-200', p.primary200)
    root.style.setProperty('--color-primary-700', p.primaryLight)
  } else {
    root.style.setProperty('--color-primary-50', p.primary50)
    root.style.setProperty('--color-primary-100', p.primary100)
    root.style.setProperty('--color-primary-200', p.primary200)
    root.style.setProperty('--color-primary-700', p.primary700)
  }
}

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [mode, setMode] = useState<Mode>(() => {
    if (typeof window !== 'undefined') {
      const stored = localStorage.getItem('dashboard-mode') as Mode | null
      if (stored) return stored
      return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    }
    return 'light'
  })

  const [palette, setPaletteState] = useState<ColorPalette>(() => {
    if (typeof window !== 'undefined') {
      const id = localStorage.getItem('dashboard-palette')
      return palettes.find((p) => p.id === id) || palettes[0]
    }
    return palettes[0]
  })

  useEffect(() => {
    const root = document.documentElement
    if (mode === 'dark') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('dashboard-mode', mode)
    applyPalette(palette, mode === 'dark')
  }, [mode, palette])

  const toggleMode = () => setMode((m) => (m === 'light' ? 'dark' : 'light'))

  const setPalette = (id: string) => {
    const p = palettes.find((x) => x.id === id) || palettes[0]
    setPaletteState(p)
    localStorage.setItem('dashboard-palette', p.id)
  }

  return (
    <ThemeContext.Provider value={{
      mode, toggleMode,
      palette, setPalette,
      theme: mode, toggle: toggleMode,
    }}>
      {children}
    </ThemeContext.Provider>
  )
}

export const useTheme = () => useContext(ThemeContext)
