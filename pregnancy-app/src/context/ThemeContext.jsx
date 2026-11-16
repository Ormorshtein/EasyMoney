import { createContext, useContext, useLayoutEffect, useState } from 'react'

// Each theme is an iOS system color (the app's tint), as RGB triples written to CSS variables on :root.
// `accent` is darkened slightly for the light colors so tinted text stays readable on white.
// Tailwind maps `accent`, `accent-deep` and `accent-soft` to them.
const THEMES = {
  rose:   { name: 'Pink',   accent: '255 45 85',  deep: '184 32 61',  soft: '255 228 233' },
  orange: { name: 'Orange', accent: '209 122 0',  deep: '170 99 0',   soft: '255 241 222' },
  amber:  { name: 'Yellow', accent: '191 145 0',  deep: '150 114 0',  soft: '255 248 222' },
  green:  { name: 'Green',  accent: '43 163 73',  deep: '31 125 55',  soft: '229 248 233' },
  teal:   { name: 'Teal',   accent: '39 144 163', deep: '28 110 125', soft: '228 245 248' },
  blue:   { name: 'Blue',   accent: '0 122 255',  deep: '0 88 184',   soft: '222 238 255' },
  indigo: { name: 'Indigo', accent: '88 86 214',  deep: '63 62 154',  soft: '233 233 250' },
  purple: { name: 'Purple', accent: '175 82 222', deep: '126 59 160', soft: '245 233 251' },
}

const DEFAULT_THEME = 'rose'
const STORAGE_KEY = 'appTheme'

const ThemeContext = createContext(null)

function applyCssVariables(theme) {
  const root = document.documentElement.style
  root.setProperty('--accent', theme.accent)
  root.setProperty('--accent-deep', theme.deep)
  root.setProperty('--accent-soft', theme.soft)
}

export function ThemeProvider({ children }) {
  const [themeId, setThemeId] = useState(() => {
    const stored = localStorage.getItem(STORAGE_KEY)
    return THEMES[stored] ? stored : DEFAULT_THEME
  })

  useLayoutEffect(() => applyCssVariables(THEMES[themeId]), [themeId])

  function applyTheme(id) {
    localStorage.setItem(STORAGE_KEY, id)
    setThemeId(id)
  }

  const themes = Object.entries(THEMES).map(([id, t]) => ({ id, name: t.name, swatch: `rgb(${t.accent})` }))

  return (
    <ThemeContext.Provider value={{ themeId, applyTheme, themes }}>
      {children}
    </ThemeContext.Provider>
  )
}

export function useTheme() {
  return useContext(ThemeContext)
}
