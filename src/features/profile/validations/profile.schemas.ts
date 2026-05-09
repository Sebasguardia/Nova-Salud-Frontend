import { z } from 'zod'

export const updateProfileSchema = z.object({
  firstName: z.string().min(1, 'El nombre es requerido'),
  lastName:  z.string().min(1, 'El apellido es requerido'),
  email:     z.string().email('Correo inválido'),
  phone:     z.string().optional(),
})

export const changePasswordProfileSchema = z
  .object({
    currentPassword: z.string().min(1, 'La contraseña actual es requerida'),
    newPassword:     z.string()
      .min(8, 'Mínimo 8 caracteres')
      .regex(/[A-Z]/, 'Debe incluir mayúscula')
      .regex(/[0-9]/, 'Debe incluir número'),
    confirmPassword: z.string().min(1, 'La confirmación es requerida'),
  })
  .refine((d) => d.newPassword === d.confirmPassword, {
    message: 'Las contraseñas no coinciden',
    path:    ['confirmPassword'],
  })

export type UpdateProfileValues          = z.infer<typeof updateProfileSchema>
export type ChangePasswordProfileValues  = z.infer<typeof changePasswordProfileSchema>