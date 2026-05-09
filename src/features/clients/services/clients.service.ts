import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import type { ClientFilters, UpdateClientPayload } from '../types/clients.types'

export const clientsService = {
  async getAll(filters: ClientFilters = {}) {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== '') params.append(k, String(v))
    })
    const res = await apiClient.get(`${ENDPOINTS.CLIENTS.BASE}?${params}`)
    return res.data
  },

  async getById(id: string) {
    const res = await apiClient.get(ENDPOINTS.CLIENTS.BY_ID(id))
    return res.data.data
  },

  async getHistory(id: string, page = 1, limit = 10) {
    const res = await apiClient.get(
      `${ENDPOINTS.CLIENTS.HISTORY(id)}?page=${page}&limit=${limit}`,
    )
    return res.data
  },

  async getPoints(id: string) {
    const res = await apiClient.get(ENDPOINTS.CLIENTS.POINTS(id))
    return res.data.data
  },

  async searchByDni(dni: string) {
    const res = await apiClient.get(`${ENDPOINTS.CLIENTS.SEARCH}?dni=${dni}`)
    return res.data.data
  },

  async update(id: string, payload: UpdateClientPayload) {
    const res = await apiClient.put(ENDPOINTS.CLIENTS.BY_ID(id), payload)
    return res.data.data
  },
}