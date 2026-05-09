import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import type { LoginCredentials, ChangePasswordPayload, AuthResponse } from '../types/auth.types'
import type { ApiResponse } from '@/types/api.types'

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const res = await apiClient.post<ApiResponse<AuthResponse>>(
      ENDPOINTS.AUTH.LOGIN,
      credentials,
    )
    return res.data.data
  },

  async changePassword(payload: ChangePasswordPayload): Promise<AuthResponse> {
    const res = await apiClient.post<ApiResponse<AuthResponse>>(
      ENDPOINTS.AUTH.CHANGE_PASSWORD,
      payload,
    )
    return res.data.data
  },

  async getMe() {
    const res = await apiClient.get(ENDPOINTS.AUTH.ME)
    return res.data.data
  },
}