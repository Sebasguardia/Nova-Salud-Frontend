import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { inventoryService } from '../services/inventory.service'
import { productSchema, type ProductFormValues } from '../validations/product.schemas'
import type { Product } from '../types/inventory.types'

export const useProductForm = (product?: Product | null, onSuccess?: () => void) => {
  const [loading, setLoading] = useState(false)
  const isEditing = !!product

  const form = useForm<ProductFormValues>({
    resolver: zodResolver(productSchema),
    defaultValues: product
      ? {
          commercialName:     product.commercialName,
          genericName:        product.genericName    ?? '',
          description:        product.description    ?? '',
          category:           product.category,
          pharmaceuticalForm: product.pharmaceuticalForm ?? '',
          concentration:      product.concentration  ?? '',
          presentation:       product.presentation   ?? '',
          laboratory:         product.laboratory     ?? '',
          purchasePrice:      Number(product.purchasePrice),
          salePrice:          Number(product.salePrice),
          currentStock:       product.currentStock,
          minimumStock:       product.minimumStock,
          expirationDate:     product.expirationDate?.split('T')[0] ?? '',
          lot:                product.lot            ?? '',
          sku:                product.sku,
          barcode:            product.barcode        ?? '',
          physicalLocation:   product.physicalLocation ?? '',
          taxApplicable:      product.taxApplicable ? 'true' : 'false',
          saleUnit:           product.saleUnit       ?? 'unidad',
        }
      : { taxApplicable: 'true', saleUnit: 'unidad', currentStock: 0, minimumStock: 0 },
  })

  const onSubmit = async (data: ProductFormValues) => {
    try {
      setLoading(true)
      const payload = {
        ...data,
        purchasePrice:  Number(data.purchasePrice),
        salePrice:      Number(data.salePrice),
        currentStock:   Number(data.currentStock),
        minimumStock:   Number(data.minimumStock),
        taxApplicable:  data.taxApplicable === 'true',
        expirationDate: data.expirationDate || undefined,
        barcode:        data.barcode        || undefined,
        genericName:    data.genericName    || undefined,
      }

      if (isEditing) {
        await inventoryService.update(product.id, payload)
        toast.success('Producto actualizado')
      } else {
        await inventoryService.create(payload)
        toast.success('Producto creado')
      }
      onSuccess?.()
    } catch (err) {
      const msg = isAxiosError(err)
        ? (err.response?.data?.message ?? 'Error al guardar el producto')
        : 'Error al guardar el producto'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return { form, onSubmit, loading, isEditing }
}