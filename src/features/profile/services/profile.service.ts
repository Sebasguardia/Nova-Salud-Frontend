import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import type { UpdateProfilePayload } from '../types/profile.types'

export const profileService = {
  async getProfile() {
    const res = await apiClient.get(ENDPOINTS.PROFILE.BASE)
    return res.data.data
  },

  async update(payload: UpdateProfilePayload) {
    const res = await apiClient.put(ENDPOINTS.PROFILE.BASE, payload)
    return res.data.data
  },

  async changePassword(payload: {
    currentPassword: string
    newPassword:     string
    confirmPassword: string
  }) {
    const res = await apiClient.post(ENDPOINTS.PROFILE.CHANGE_PASSWORD, payload)
    return res.data.data
  },
}