import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { useAuthStore } from '@/stores/auth.store'
import { authService }  from '../services/auth.service'
import { ROUTES }       from '@/constants/routes'
import type { LoginFormValues } from '../validations/auth.schemas'

export const useLogin = () => {
  const [loading, setLoading] = useState(false)
  const setAuth  = useAuthStore((s) => s.setAuth)
  const navigate = useNavigate()

  const login = async (data: LoginFormValues) => {
    try {
      setLoading(true)
      const response = await authService.login(data)

      setAuth(
        {
          id:                response.user.id,
          firstName:         response.user.firstName,
          lastName:          response.user.lastName,
          email:             response.user.email,
          role:              response.user.role,
          mustChangePassword: response.mustChangePassword,
          permissions:       response.user.permissions,
        },
        response.token,
      )

      if (response.mustChangePassword) {
        navigate(ROUTES.CHANGE_PASSWORD)
      } else {
        navigate(ROUTES.DASHBOARD)
      }
    } catch (err) {
      const msg = isAxiosError(err)
        ? (err.response?.data?.message ?? 'Error al iniciar sesión')
        : 'Error al iniciar sesión'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return { login, loading }
}