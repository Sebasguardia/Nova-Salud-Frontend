import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import type { CreateDiscountRulePayload } from '../types/settings.types'

export const settingsService = {
  async getAll() {
    const res = await apiClient.get(ENDPOINTS.SETTINGS.BASE)
    return res.data.data
  },

  async updateMany(settings: Record<string, string>) {
    const res = await apiClient.put(ENDPOINTS.SETTINGS.BASE, { settings })
    return res.data.data
  },

  async getDiscountRules() {
    const res = await apiClient.get(ENDPOINTS.SETTINGS.DISCOUNTS)
    return res.data.data
  },

  async createDiscountRule(payload: CreateDiscountRulePayload) {
    const res = await apiClient.post(ENDPOINTS.SETTINGS.DISCOUNTS, payload)
    return res.data.data
  },

  async updateDiscountRule(id: string, payload: Partial<CreateDiscountRulePayload>) {
    const res = await apiClient.put(ENDPOINTS.SETTINGS.DISCOUNT_BY_ID(id), payload)
    return res.data.data
  },

  async deleteDiscountRule(id: string) {
    const res = await apiClient.delete(ENDPOINTS.SETTINGS.DISCOUNT_BY_ID(id))
    return res.data.data
  },
}