import { useEffect } from 'react'
import { useForm }   from 'react-hook-form'
import Input   from '@/components/ui/Input'
import Button  from '@/components/ui/Button'
import Divider from '@/components/ui/Divider'
import type { SystemSettings } from '../types/settings.types'

interface Props {
  settings: SystemSettings | null
  onSave:   (v: Record<string, string>) => void
  saving:   boolean
}

const TaxConfigForm = ({ settings, onSave, saving }: Props) => {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: {
      igv_rate:       '18',
      points_per_sol: '1',
      points_value:   '0.01',
    },
  })

  useEffect(() => {
    if (settings) reset({
      igv_rate:       settings.igv_rate       ?? '18',
      points_per_sol: settings.points_per_sol ?? '1',
      points_value:   settings.points_value   ?? '0.01',
    })
  }, [settings, reset])

  return (
    <form onSubmit={handleSubmit(onSave as any)} className="flex flex-col gap-5">
      <div>
        <p className="text-xs font-medium text-light-muted dark:text-dark-muted uppercase tracking-wide mb-3">
          Impuesto
        </p>
        <Input
          label="Porcentaje de IGV (%)"
          type="number"
          step="0.01"
          hint="Valor aplicado a productos con IGV habilitado"
          {...register('igv_rate')}
        />
      </div>

      <Divider />

      <div>
        <p className="text-xs font-medium text-light-muted dark:text-dark-muted uppercase tracking-wide mb-3">
          Programa de puntos
        </p>
        <div className="grid grid-cols-2 gap-3">
          <Input
            label="Puntos por sol gastado"
            type="number"
            step="0.1"
            hint="Ej: 1 punto por cada S/. 1"
            {...register('points_per_sol')}
          />
          <Input
            label="Valor por punto (S/.)"
            type="number"
            step="0.001"
            hint="Ej: S/. 0.01 por cada punto"
            {...register('points_value')}
          />
        </div>
      </div>

      <div className="flex justify-end">
        <Button type="submit" size="sm" loading={saving}>Guardar</Button>
      </div>
    </form>
  )
}

export default TaxConfigForm