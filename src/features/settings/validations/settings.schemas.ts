import { z } from 'zod'

export const generalSettingsSchema = z.object({
  botica_name:    z.string().min(1, 'El nombre es requerido'),
  ruc:            z.string().min(11).max(11),
  address:        z.string().min(1, 'La dirección es requerida'),
  igv_rate:       z.coerce.number().min(0).max(100),
  points_per_sol: z.coerce.number().min(0),
  points_value:   z.coerce.number().min(0),
})

export const discountRuleSchema = z.object({
  name:      z.string().min(1, 'El nombre es requerido'),
  type:      z.string().min(1, 'El tipo es requerido'),
  value:     z.coerce.number().min(0, 'El valor debe ser mayor a 0'),
  condition: z.string().optional(),
  isActive:  z.boolean().optional(),
  priority:  z.coerce.number().optional(),
})

export type GeneralSettingsValues = z.infer<typeof generalSettingsSchema>
export type DiscountRuleFormValues = z.infer<typeof discountRuleSchema>