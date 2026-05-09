import { useState } from 'react'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { usersService } from '../services/users.service'
import { ALL_MODULES }  from '../constants/users.constants'
import type { UserPermission, UserData } from '../types/users.types'

const defaultPermissions = (user: UserData): UserPermission[] =>
  ALL_MODULES.map((module) => {
    const existing = user.permissions?.find((p) => p.module === module)

    return {
      module,
      canAccess: existing?.canAccess ?? false,
      canCreate: existing?.canCreate ?? false,
      canEdit: existing?.canEdit ?? false,
      canDelete: existing?.canDelete ?? false,
    }
  })

export const usePermissions = (user: UserData | null, onSuccess?: () => void) => {
  const [permissions, setPermissions] = useState<UserPermission[]>(
    user ? defaultPermissions(user) : [],
  )
  const [loading, setLoading] = useState(false)

  const toggle = (
    module: string,
    key: keyof Omit<UserPermission, 'module'>,
    value: boolean,
  ) => {
    setPermissions((prev) =>
      prev.map((p) => {
        if (p.module !== module) return p
        const updated = { ...p, [key]: value }
        if (key === 'canAccess' && !value) {
          return { ...updated, canCreate: false, canEdit: false, canDelete: false }
        }
        if (key !== 'canAccess' && value) {
          return { ...updated, canAccess: true }
        }
        return updated
      }),
    )
  }

  const save = async () => {
    if (!user) return
    try {
      setLoading(true)
      await usersService.updatePermissions(user.id, permissions)
      toast.success('Permisos actualizados')
      onSuccess?.()
    } catch (err) {
      const msg = isAxiosError(err)
        ? (err.response?.data?.message ?? 'Error al actualizar permisos')
        : 'Error al actualizar permisos'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return { permissions, toggle, save, loading }
}