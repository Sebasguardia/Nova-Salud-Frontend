import { useState, useEffect } from 'react'
import { dashboardService } from '../services/dashboard.service'
import type { RevenueChartPoint, StockAlert } from '../types/dashboard.types'

export const useDashboardData = () => {
  const [chartData, setChartData] = useState<RevenueChartPoint[]>([])
  const [alerts,    setAlerts]    = useState<StockAlert[]>([])
  const [loading,   setLoading]   = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true)
        const [chart, alertsData] = await Promise.all([
          dashboardService.getRevenueChart(),
          dashboardService.getAlerts(),
        ])
        setChartData(chart)
        setAlerts(alertsData)
      } catch {
        // silenciar
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  return { chartData, alerts, loading }
}