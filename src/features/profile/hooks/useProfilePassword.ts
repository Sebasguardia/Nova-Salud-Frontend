import { useState } from 'react'
import { useForm }  from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { profileService } from '../services/profile.service'
import {
  changePasswordProfileSchema,
  type ChangePasswordProfileValues,
} from '../validations/profile.schemas'

export const useProfilePassword = () => {
  const [loading, setLoading] = useState(false)

  const form = useForm<ChangePasswordProfileValues>({
    resolver: zodResolver(changePasswordProfileSchema),
  })

  const changePassword = async (data: ChangePasswordProfileValues) => {
    try {
      setLoading(true)
      await profileService.changePassword(data)
      toast.success('Contraseña actualizada correctamente')
      form.reset()
    } catch (err) {
      const msg = isAxiosError(err) ? (err.response?.data?.message ?? 'Error') : 'Error'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return { form, changePassword, loading }
}