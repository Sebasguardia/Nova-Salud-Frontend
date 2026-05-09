import { useState } from 'react'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { usersService } from '../services/users.service'

export const useResetPassword = (onSuccess?: () => void) => {
  const [loading,    setLoading]    = useState(false)
  const [targetUser, setTargetUser] = useState<{ id: string; name: string } | null>(null)

  const open  = (id: string, name: string) => setTargetUser({ id, name })
  const close  = () => setTargetUser(null)

  const reset = async () => {
    if (!targetUser) return
    try {
      setLoading(true)
      await usersService.resetPassword(targetUser.id)
      toast.success('Contraseña restablecida al DNI')
      close()
      onSuccess?.()
    } catch (err) {
      const msg = isAxiosError(err)
        ? (err.response?.data?.message ?? 'Error al restablecer')
        : 'Error al restablecer'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return { targetUser, open, close, reset, loading }
}