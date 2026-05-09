import axios from 'axios'
import { API_BASE } from '@/constants/api.endpoints'

const apiClient = axios.create({
  baseURL: API_BASE,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
})

// Request interceptor — inyecta JWT
apiClient.interceptors.request.use((config) => {
  try {
    const raw = localStorage.getItem('auth-storage')
    if (raw) {
      const parsed = JSON.parse(raw)
      const token  = parsed?.state?.token
      if (token) config.headers.Authorization = `Bearer ${token}`
    }
  } catch { /* silenciar */ }
  return config
})

// Response interceptor — maneja 401
apiClient.interceptors.response.use(
  (res) => res,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('auth-storage')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  },
)

export default apiClient