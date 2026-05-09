import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import type { ReportFilters } from '../types/reports.types'

const buildParams = (filters: ReportFilters) => {
  const params = new URLSearchParams()
  Object.entries(filters).forEach(([k, v]) => {
    if (v !== undefined && v !== '') params.append(k, String(v))
  })
  return params.toString()
}

export const reportsService = {
  async getSalesSummary(filters: ReportFilters) {
    const res = await apiClient.get(`${ENDPOINTS.REPORTS.SALES}?${buildParams(filters)}`)
    return res.data.data
  },

  async getTopProducts(filters: ReportFilters) {
    const res = await apiClient.get(`${ENDPOINTS.REPORTS.TOP_PRODUCTS}?${buildParams(filters)}`)
    return res.data.data
  },

  async getInventoryStatus() {
    const res = await apiClient.get(ENDPOINTS.REPORTS.INVENTORY)
    return res.data.data
  },

  async getTopClients(filters: ReportFilters) {
    const res = await apiClient.get(`${ENDPOINTS.REPORTS.CLIENTS}?${buildParams(filters)}`)
    return res.data.data
  },

  async getPointsSummary(filters: ReportFilters) {
    const res = await apiClient.get(`${ENDPOINTS.REPORTS.POINTS}?${buildParams(filters)}`)
    return res.data.data
  },

  async exportCsv(filters: ReportFilters): Promise<Blob> {
    const res = await apiClient.get(
      `${ENDPOINTS.REPORTS.EXPORT_CSV}?${buildParams(filters)}`,
      { responseType: 'blob' },
    )
    return res.data
  },
}