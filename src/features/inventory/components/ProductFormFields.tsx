import { type UseFormReturn } from 'react-hook-form'
import Input       from '@/components/ui/Input'
import Select      from '@/components/ui/Select'
import Textarea    from '@/components/ui/Textarea'
import DatePicker  from '@/components/ui/DatePicker'
import BarcodeInput from './BarcodeInput'
import Divider     from '@/components/ui/Divider'
import {
  CATEGORY_OPTIONS, FORM_OPTIONS,
  UNIT_OPTIONS, BOOL_OPTIONS,
} from '../constants/product.form.fields'
import type { ProductFormValues } from '../validations/product.schemas'

interface Props {
  form: UseFormReturn<ProductFormValues>
}

const ProductFormFields = ({ form }: Props) => {
  const { register, formState: { errors }, setValue, watch } = form

  return (
    <div className="flex flex-col gap-5">
      {/* Información básica */}
      <div>
        <p className="text-xs font-medium text-light-muted dark:text-dark-muted uppercase tracking-wide mb-3">
          Información básica
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="Nombre comercial *"
            placeholder="Ej: Paracetamol 500mg"
            error={errors.commercialName?.message}
            {...register('commercialName')}
          />
          <Input
            label="Nombre genérico"
            placeholder="Ej: Acetaminofén"
            {...register('genericName')}
          />
          <div className="sm:col-span-2">
            <Textarea
              label="Descripción"
              placeholder="Uso o indicaciones del medicamento"
              rows={2}
              {...register('description')}
            />
          </div>
        </div>
      </div>

      <Divider />

      {/* Clasificación farmacéutica */}
      <div>
        <p className="text-xs font-medium text-light-muted dark:text-dark-muted uppercase tracking-wide mb-3">
          Clasificación farmacéutica
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Select
            label="Categoría *"
            options={CATEGORY_OPTIONS}
            placeholder="Selecciona categoría"
            error={errors.category?.message}
            value={watch('category') ?? ''}
            onChange={(e) => setValue('category', e.target.value)}
          />
          <Select
            label="Forma farmacéutica"
            options={FORM_OPTIONS}
            placeholder="Selecciona forma"
            value={watch('pharmaceuticalForm') ?? ''}
            onChange={(e) => setValue('pharmaceuticalForm', e.target.value)}
          />
          <Input
            label="Concentración"
            placeholder="Ej: 500mg"
            {...register('concentration')}
          />
          <Input
            label="Presentación"
            placeholder="Ej: Caja x 100 tabletas"
            {...register('presentation')}
          />
          <Input
            label="Laboratorio"
            placeholder="Ej: Farmindustria"
            {...register('laboratory')}
          />
        </div>
      </div>

      <Divider />

      {/* Precios y unidades */}
      <div>
        <p className="text-xs font-medium text-light-muted dark:text-dark-muted uppercase tracking-wide mb-3">
          Precios y unidades
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <Input
            label="Precio compra *"
            type="number"
            step="0.01"
            placeholder="0.00"
            error={errors.purchasePrice?.message}
            {...register('purchasePrice')}
          />
          <Input
            label="Precio venta *"
            type="number"
            step="0.01"
            placeholder="0.00"
            error={errors.salePrice?.message}
            {...register('salePrice')}
          />
          <Select
            label="Unidad de venta"
            options={UNIT_OPTIONS}
            value={watch('saleUnit') ?? 'unidad'}
            onChange={(e) => setValue('saleUnit', e.target.value)}
          />
          <Select
            label="Aplica IGV"
            options={BOOL_OPTIONS}
            value={watch('taxApplicable') ?? 'true'}
            onChange={(e) => setValue('taxApplicable', e.target.value)}
          />
        </div>
      </div>

      <Divider />

      {/* Control de stock */}
      <div>
        <p className="text-xs font-medium text-light-muted dark:text-dark-muted uppercase tracking-wide mb-3">
          Control de stock
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          <Input
            label="Stock actual *"
            type="number"
            placeholder="0"
            error={errors.currentStock?.message}
            {...register('currentStock')}
          />
          <Input
            label="Stock mínimo *"
            type="number"
            placeholder="0"
            error={errors.minimumStock?.message}
            {...register('minimumStock')}
          />
          <DatePicker
            label="Fecha de vencimiento"
            error={errors.expirationDate?.message}
            {...register('expirationDate')}
          />
        </div>
      </div>

      <Divider />

      {/* Logística */}
      <div>
        <p className="text-xs font-medium text-light-muted dark:text-dark-muted uppercase tracking-wide mb-3">
          Logística interna
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <Input
            label="SKU *"
            placeholder="Ej: MED-001"
            error={errors.sku?.message}
            className="font-mono"
            {...register('sku')}
          />
          <BarcodeInput
            label="Código de barras"
            placeholder="Escanea o escribe el código"
            {...register('barcode')}
          />
          <Input
            label="Lote"
            placeholder="Ej: LOT-2024-001"
            className="font-mono"
            {...register('lot')}
          />
          <Input
            label="Ubicación física"
            placeholder="Ej: Pasillo A, Estante 3"
            {...register('physicalLocation')}
          />
        </div>
      </div>
    </div>
  )
}

export default ProductFormFields