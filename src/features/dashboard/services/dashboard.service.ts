import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import type { DashboardStats, RevenueChartPoint, StockAlert } from '../types/dashboard.types'
import type { ApiResponse } from '@/types/api.types'

export const dashboardService = {
  async getStats(): Promise<DashboardStats> {
    const res = await apiClient.get<ApiResponse<DashboardStats>>(
      ENDPOINTS.DASHBOARD.STATS,
    )
    return res.data.data
  },

  async getRevenueChart(): Promise<RevenueChartPoint[]> {
    const res = await apiClient.get<ApiResponse<RevenueChartPoint[]>>(
      ENDPOINTS.DASHBOARD.CHART,
    )
    return res.data.data
  },

  async getAlerts(): Promise<StockAlert[]> {
    const res = await apiClient.get<ApiResponse<StockAlert[]>>(
      ENDPOINTS.ALERTS.BASE,
    )
    return res.data.data
  },
}