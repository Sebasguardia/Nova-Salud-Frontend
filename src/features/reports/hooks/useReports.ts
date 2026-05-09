import { useState, useEffect, useCallback } from 'react'
import { reportsService } from '../services/reports.service'
import type {
  ReportFilters, SalesReportData, TopProduct,
  InventoryStatus, TopClient, PointsSummary,
} from '../types/reports.types'

export const useReports = (filters: ReportFilters) => {
  const [salesData,    setSalesData]    = useState<SalesReportData | null>(null)
  const [topProducts,  setTopProducts]  = useState<TopProduct[]>([])
  const [inventory,    setInventory]    = useState<InventoryStatus | null>(null)
  const [topClients,   setTopClients]   = useState<TopClient[]>([])
  const [pointsSummary,setPointsSummary]= useState<PointsSummary | null>(null)
  const [loading,      setLoading]      = useState(true)

  const fetch = useCallback(async () => {
    try {
      setLoading(true)
      const [sales, products, inv, clients, points] = await Promise.all([
        reportsService.getSalesSummary(filters),
        reportsService.getTopProducts(filters),
        reportsService.getInventoryStatus(),
        reportsService.getTopClients(filters),
        reportsService.getPointsSummary(filters),
      ])
      setSalesData(sales)
      setTopProducts(products ?? [])
      setInventory(inv)
      setTopClients(clients ?? [])
      setPointsSummary(points)
    } catch {
      /* silenciar */
    } finally {
      setLoading(false)
    }
  }, [filters])

  useEffect(() => { fetch() }, [fetch])

  return {
    salesData, topProducts, inventory,
    topClients, pointsSummary, loading, refetch: fetch,
  }
}