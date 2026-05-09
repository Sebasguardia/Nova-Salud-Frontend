import { useState, useEffect } from 'react'
import { dashboardService } from '../services/dashboard.service'
import type { DashboardStats } from '../types/dashboard.types'

export const useDashboardStats = () => {
  const [stats,   setStats]   = useState<DashboardStats | null>(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState<string | null>(null)

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true)
        const data = await dashboardService.getStats()
        setStats(data)
        setError(null)
      } catch {
        setError('Error al cargar estadísticas')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  return { stats, loading, error }
}