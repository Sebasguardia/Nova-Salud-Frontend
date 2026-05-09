import { useDiscountForm }    from '../hooks/useDiscountForm'
import DiscountTypeSelector   from './DiscountTypeSelector'
import Input   from '@/components/ui/Input'
import Toggle  from '@/components/ui/Toggle'
import Button  from '@/components/ui/Button'
import type { DiscountRule } from '../types/settings.types'

interface Props {
  rule?:      DiscountRule | null
  onSuccess?: () => void
  onCancel?:  () => void
}

const DiscountRuleForm = ({ rule, onSuccess, onCancel }: Props) => {
  const { form, onSubmit, loading, isEditing } = useDiscountForm(rule, onSuccess)
  const { register, handleSubmit, setValue, watch, formState: { errors } } = form

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <Input
        label="Nombre de la regla *"
        placeholder="Ej: Descuento por monto mínimo"
        error={errors.name?.message}
        {...register('name')}
      />

      <DiscountTypeSelector
        value={watch('type') ?? ''}
        onChange={(v) => setValue('type', v)}
        error={errors.type?.message}
      />

      <div className="grid grid-cols-2 gap-3">
        <Input
          label="Valor *"
          type="number"
          step="0.01"
          placeholder="Ej: 10 para 10%"
          hint="Porcentaje o monto según el tipo"
          error={errors.value?.message}
          {...register('value')}
        />
        <Input
          label="Prioridad"
          type="number"
          hint="Mayor número = mayor prioridad"
          {...register('priority')}
        />
      </div>

      <Input
        label="Condición (JSON opcional)"
        placeholder='{"minimumAmount": 50}'
        hint="Para tipos que requieren condición"
        {...register('condition')}
      />

      <Toggle
        label="Regla activa"
        checked={watch('isActive') ?? true}
        onChange={(v) => setValue('isActive', v)}
      />

      <div className="flex justify-end gap-2 pt-2 border-t border-black/8 dark:border-white/8">
        {onCancel && (
          <Button type="button" variant="secondary" size="sm" onClick={onCancel}>
            Cancelar
          </Button>
        )}
        <Button type="submit" size="sm" loading={loading}>
          {isEditing ? 'Guardar cambios' : 'Crear regla'}
        </Button>
      </div>
    </form>
  )
}

export default DiscountRuleForm