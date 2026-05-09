import { z } from 'zod'

export const createUserSchema = z.object({
  firstName: z.string().min(1, 'El nombre es requerido'),
  lastName:  z.string().min(1, 'El apellido es requerido'),
  email:     z.string().email('Correo inválido'),
  dni:       z.string().length(8, 'El DNI debe tener 8 dígitos').regex(/^\d+$/, 'Solo números'),
  phone:     z.string().optional(),
  position:  z.string().min(1, 'El cargo es requerido'),
  role:      z.enum(['ADMIN', 'USER']).optional(),
})

export type CreateUserFormValues = z.infer<typeof createUserSchema>