import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import type { AuditFilters } from '../types/audit.types'

export const auditService = {
  async getAll(filters: AuditFilters = {}) {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== '') params.append(k, String(v))
    })
    const res = await apiClient.get(`${ENDPOINTS.AUDIT.BASE}?${params}`)
    return res.data
  },

  async getById(id: string) {
    const res = await apiClient.get(ENDPOINTS.AUDIT.BY_ID(id))
    return res.data.data
  },

  async getByUser(userId: string, page = 1) {
    const res = await apiClient.get(`${ENDPOINTS.AUDIT.BY_USER(userId)}?page=${page}&limit=20`)
    return res.data
  },
}