import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { useAuthStore } from '@/stores/auth.store'
import { authService }  from '../services/auth.service'
import { ROUTES }       from '@/constants/routes'
import type { ChangePasswordFormValues } from '../validations/auth.schemas'

export const useChangePassword = () => {
  const [loading, setLoading] = useState(false)
  const { setAuth, user }     = useAuthStore()
  const navigate              = useNavigate()

  const changePassword = async (data: ChangePasswordFormValues) => {
    try {
      setLoading(true)
      const response = await authService.changePassword({
        currentPassword: data.currentPassword,
        newPassword:     data.newPassword,
        confirmPassword: data.confirmPassword,
      })

      setAuth(
        {
          id:                response.user.id,
          firstName:         response.user.firstName,
          lastName:          response.user.lastName,
          email:             response.user.email,
          role:              response.user.role,
          mustChangePassword: false,
          permissions:       response.user.permissions,
        },
        response.token,
      )

      toast.success('Contraseña actualizada correctamente')
      navigate(ROUTES.DASHBOARD)
    } catch (err) {
      const msg = isAxiosError(err)
        ? (err.response?.data?.message ?? 'Error al cambiar la contraseña')
        : 'Error al cambiar la contraseña'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return { changePassword, loading, user }
}