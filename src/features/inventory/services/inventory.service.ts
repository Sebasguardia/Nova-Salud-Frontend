import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import type { CreateProductPayload, UpdateProductPayload, ProductFilters } from '../types/inventory.types'

export const inventoryService = {
  async getAll(filters: ProductFilters = {}) {
    const params = new URLSearchParams()
    Object.entries(filters).forEach(([k, v]) => {
      if (v !== undefined && v !== '') params.append(k, String(v))
    })
    const res = await apiClient.get(`${ENDPOINTS.PRODUCTS.BASE}?${params}`)
    return res.data
  },

  async getById(id: string) {
    const res = await apiClient.get(ENDPOINTS.PRODUCTS.BY_ID(id))
    return res.data.data
  },

  async getByBarcode(code: string) {
    const res = await apiClient.get(ENDPOINTS.PRODUCTS.BARCODE(code))
    return res.data.data
  },

  async getAlerts() {
    const res = await apiClient.get(ENDPOINTS.PRODUCTS.ALERTS)
    return res.data.data
  },

  async create(payload: CreateProductPayload) {
    const res = await apiClient.post(ENDPOINTS.PRODUCTS.BASE, payload)
    return res.data.data
  },

  async update(id: string, payload: UpdateProductPayload) {
    const res = await apiClient.put(ENDPOINTS.PRODUCTS.BY_ID(id), payload)
    return res.data.data
  },

  async remove(id: string) {
    const res = await apiClient.delete(ENDPOINTS.PRODUCTS.BY_ID(id))
    return res.data.data
  },
}