import { useProductForm } from '../hooks/useProductForm'
import ProductFormFields  from './ProductFormFields'
import Button from '@/components/ui/Button'
import type { Product } from '../types/inventory.types'

interface Props {
  product?:   Product | null
  onSuccess?: () => void
  onCancel?:  () => void
}

const ProductForm = ({ product, onSuccess, onCancel }: Props) => {
  const { form, onSubmit, loading, isEditing } = useProductForm(product, onSuccess)

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-5">
      <ProductFormFields form={form} />

      <div className="flex justify-end gap-2 pt-2 border-t border-black/8 dark:border-white/8">
        {onCancel && (
          <Button type="button" variant="secondary" size="sm" onClick={onCancel}>
            Cancelar
          </Button>
        )}
        <Button type="submit" size="sm" loading={loading}>
          {isEditing ? 'Guardar cambios' : 'Crear producto'}
        </Button>
      </div>
    </form>
  )
}

export default ProductForm