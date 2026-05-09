import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import type { CreateUserPayload, UserFilters, UserPermission } from '../types/users.types'

export const usersService = {
  async getAll(filters: UserFilters = {}) {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== '') params.append(k, String(v))
    })
    const res = await apiClient.get(`${ENDPOINTS.USERS.BASE}?${params}`)
    return res.data
  },

  async getById(id: string) {
    const res = await apiClient.get(ENDPOINTS.USERS.BY_ID(id))
    return res.data.data
  },

  async create(payload: CreateUserPayload) {
    const res = await apiClient.post(ENDPOINTS.USERS.BASE, payload)
    return res.data.data
  },

  async update(id: string, payload: Partial<CreateUserPayload>) {
    const res = await apiClient.put(ENDPOINTS.USERS.BY_ID(id), payload)
    return res.data.data
  },

  async deactivate(id: string) {
    const res = await apiClient.delete(ENDPOINTS.USERS.BY_ID(id))
    return res.data.data
  },

  async toggleActive(id: string) {
    const res = await apiClient.patch(ENDPOINTS.USERS.TOGGLE_ACTIVE(id))
    return res.data.data
  },

  async updatePermissions(id: string, permissions: UserPermission[]) {
    const res = await apiClient.put(ENDPOINTS.USERS.PERMISSIONS(id), { permissions })
    return res.data.data
  },

  async resetPassword(id: string) {
    const res = await apiClient.post(ENDPOINTS.USERS.RESET_PASSWORD(id))
    return res.data.data
  },
}