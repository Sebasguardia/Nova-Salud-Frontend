import { useState } from 'react'
import { useForm }  from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { usersService } from '../services/users.service'
import { createUserSchema, type CreateUserFormValues } from '../validations/user.schemas'
import type { UserData } from '../types/users.types'

export const useUserForm = (user?: UserData | null, onSuccess?: () => void) => {
  const [loading,  setLoading]  = useState(false)
  const isEditing = !!user

  const form = useForm<CreateUserFormValues>({
    resolver: zodResolver(createUserSchema),
    defaultValues: user ? {
      firstName: user.firstName,
      lastName:  user.lastName,
      email:     user.email,
      dni:       user.dni,
      phone:     user.phone ?? '',
      position:  user.position,
      role:      user.role,
    } : { role: 'USER' },
  })

  const onSubmit = async (data: CreateUserFormValues) => {
    try {
      setLoading(true)
      if (isEditing) {
        await usersService.update(user.id, data)
        toast.success('Usuario actualizado')
      } else {
        await usersService.create(data)
        toast.success('Usuario creado — credenciales enviadas por correo')
      }
      onSuccess?.()
    } catch (err) {
      const msg = isAxiosError(err)
        ? (err.response?.data?.message ?? 'Error al guardar')
        : 'Error al guardar'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return { form, onSubmit, loading, isEditing }
}