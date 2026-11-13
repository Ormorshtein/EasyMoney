import { createContext, useContext, useLayoutEffect, useState } from 'react'

// Each theme is a set of RGB triples written to CSS variables on :root.
// Tailwind maps `accent`, `accent-deep`, `accent-soft` and `accent-pair` to them.
const THEMES = {
  rose:   { name: 'Rose',     accent: '225 85 110', deep: '168 48 78',  soft: '253 236 239', pair: '246 166 124' },
  orange: { name: 'Apricot',  accent: '232 120 72', deep: '172 76 38',  soft: '253 239 230', pair: '245 186 96'  },
  amber:  { name: 'Honey',    accent: '206 144 36', deep: '140 94 16',  soft: '252 244 224', pair: '238 122 92'  },
  green:  { name: 'Sage',     accent: '92 158 116', deep: '52 108 76',  soft: '234 245 237', pair: '196 212 120' },
  teal:   { name: 'Lagoon',   accent: '34 152 148', deep: '18 104 102', soft: '226 245 243', pair: '124 196 224' },
  blue:   { name: 'Sky',      accent: '76 128 214', deep: '42 82 156',  soft: '233 240 252', pair: '136 196 232' },
  indigo: { name: 'Twilight', accent: '98 100 214', deep: '62 62 156',  soft: '237 237 252', pair: '178 136 230' },
  purple: { name: 'Lilac',    accent: '152 100 210', deep: '104 62 158', soft: '243 236 252', pair: '236 142 190' },
}

const DEFAULT_THEME = 'rose'
const STORAGE_KEY = 'appTheme'

const ThemeContext = createContext(null)

function applyCssVariables(theme) {
  const root = document.documentElement.style
  root.setProperty('--accent', theme.accent)
  root.setProperty('--accent-deep', theme.deep)
  root.setProperty('--accent-soft', theme.soft)
  root.setProperty('--accent-pair', theme.pair)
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
