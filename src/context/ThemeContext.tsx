import { createContext } from 'react'
import type { ThemeMode } from '@/types/common.types'

export interface ThemeContextValue {
  theme:       ThemeMode
  toggleTheme: () => void
  isDark:      boolean
}

export const ThemeContext = createContext<ThemeContextValue>({
  theme:       'light',
  toggleTheme: () => {},
  isDark:      false,
})