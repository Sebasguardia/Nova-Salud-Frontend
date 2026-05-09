import { z } from 'zod'

export const productSchema = z.object({
  commercialName:     z.string().min(1, 'El nombre comercial es requerido'),
  genericName:        z.string().optional(),
  description:        z.string().optional(),
  category:           z.string().min(1, 'La categoría es requerida'),
  pharmaceuticalForm: z.string().optional(),
  concentration:      z.string().optional(),
  presentation:       z.string().optional(),
  laboratory:         z.string().optional(),
  purchasePrice:      z.coerce.number().positive('El precio de compra debe ser mayor a 0'),
  salePrice:          z.coerce.number().positive('El precio de venta debe ser mayor a 0'),
  currentStock:       z.coerce.number().min(0, 'El stock no puede ser negativo'),
  minimumStock:       z.coerce.number().min(0, 'El stock mínimo no puede ser negativo'),
  expirationDate:     z.string().optional(),
  lot:                z.string().optional(),
  sku:                z.string().min(1, 'El SKU es requerido'),
  barcode:            z.string().optional(),
  physicalLocation:   z.string().optional(),
  taxApplicable:      z.string().optional(),
  saleUnit:           z.string().optional(),
})

export type ProductFormValues = z.infer<typeof productSchema>