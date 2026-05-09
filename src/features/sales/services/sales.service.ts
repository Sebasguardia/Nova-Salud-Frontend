import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import type { SalePayload, SaleFilters } from '../types/sales.types'

export const salesService = {
  async create(payload: SalePayload) {
    const res = await apiClient.post(ENDPOINTS.SALES.BASE, payload)
    return res.data.data
  },

  async getAll(filters: SaleFilters = {}) {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== '') params.append(k, String(v))
    })
    const res = await apiClient.get(`${ENDPOINTS.SALES.BASE}?${params}`)
    return res.data
  },

  async getById(id: string) {
    const res = await apiClient.get(ENDPOINTS.SALES.BY_ID(id))
    return res.data.data
  },

  async getReceiptUrl(id: string): Promise<string> {
    return `${ENDPOINTS.SALES.RECEIPT(id)}`
  },

  async getDailySummary() {
    const res = await apiClient.get(ENDPOINTS.SALES.SUMMARY_TODAY)
    return res.data.data
  },
}