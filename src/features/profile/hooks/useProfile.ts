import { useState, useEffect } from 'react'
import { useForm }    from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { profileService } from '../services/profile.service'
import { useAuthStore }   from '@/stores/auth.store'
import { updateProfileSchema, type UpdateProfileValues } from '../validations/profile.schemas'
import type { ProfileData } from '../types/profile.types'

export const useProfile = () => {
  const [profile, setProfile] = useState<ProfileData | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving,  setSaving]  = useState(false)
  const updateUser = useAuthStore((s) => s.updateUser)

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await profileService.getProfile()
        setProfile(data)
      } catch { setProfile(null) }
      finally  { setLoading(false) }
    }
    fetch()
  }, [])

  const form = useForm<UpdateProfileValues>({
    resolver: zodResolver(updateProfileSchema),
    values: profile ? {
      firstName: profile.firstName,
      lastName:  profile.lastName,
      email:     profile.email,
      phone:     profile.phone ?? '',
    } : undefined,
  })

  const save = async (data: UpdateProfileValues) => {
    try {
      setSaving(true)
      const updated = await profileService.update(data)
      setProfile(updated)
      updateUser({
        firstName: updated.firstName,
        lastName:  updated.lastName,
        email:     updated.email,
      })
      toast.success('Perfil actualizado')
    } catch (err) {
      const msg = isAxiosError(err) ? (err.response?.data?.message ?? 'Error') : 'Error'
      toast.error(msg)
    } finally {
      setSaving(false)
    }
  }

  return { profile, loading, form, save, saving }
}