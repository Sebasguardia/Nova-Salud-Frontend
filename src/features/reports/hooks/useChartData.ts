import { useMemo } from 'react'
import { useTheme } from '@/hooks/useTheme'

export const useChartColors = () => {
  const { isDark } = useTheme()

  return useMemo(() => ({
    revenue:  isDark ? '#F4C775' : '#D97706',
    sales:    isDark ? '#9FE1CB' : '#0F6E56',
    normal:   isDark ? '#9FE1CB' : '#3B6D11',
    medium:   isDark ? '#FAC775' : '#854F0B',
    low:      isDark ? '#F09595' : '#A32D2D',
    critical: isDark ? '#EF4444' : '#7F1D1D',
    grid:     isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)',
    text:     isDark ? 'rgba(255,255,255,0.4)'  : 'rgba(0,0,0,0.4)',
    tooltip: {
      bg:     isDark ? '#1a1a1a' : '#fff',
      border: isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)',
      color:  isDark ? '#fff'    : '#2C2C2A',
    },
  }), [isDark])
}