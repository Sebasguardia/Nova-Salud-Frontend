import { useEffect } from 'react'
import { useForm }   from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import Input  from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import { generalSettingsSchema, type GeneralSettingsValues } from '../validations/settings.schemas'
import type { SystemSettings } from '../types/settings.types'

interface Props {
  settings: SystemSettings | null
  onSave:   (values: Record<string, string>) => void
  saving:   boolean
}

const GeneralSettingsForm = ({ settings, onSave, saving }: Props) => {
  const { register, handleSubmit, reset, formState: { errors } } = useForm<GeneralSettingsValues>({
    resolver: zodResolver(generalSettingsSchema),
  })

  useEffect(() => {
    if (settings) reset({
      botica_name: settings.botica_name ?? '',
      ruc:         settings.ruc         ?? '',
      address:     settings.address     ?? '',
      igv_rate:    Number(settings.igv_rate ?? 18),
      points_per_sol: Number(settings.points_per_sol ?? 1),
      points_value:   Number(settings.points_value   ?? 0.01),
    })
  }, [settings, reset])

  const onSubmit = (data: GeneralSettingsValues) => {
    const payload: Record<string, string> = {
      botica_name:    data.botica_name,
      ruc:            data.ruc,
      address:        data.address,
      igv_rate:       String(data.igv_rate),
      points_per_sol: String(data.points_per_sol),
      points_value:   String(data.points_value),
    }
    onSave(payload)
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <div className="sm:col-span-2">
          <Input label="Nombre de la botica" error={errors.botica_name?.message} {...register('botica_name')} />
        </div>
        <Input label="RUC" error={errors.ruc?.message} className="font-mono" {...register('ruc')} />
        <div className="sm:col-span-2">
          <Input label="Dirección" error={errors.address?.message} {...register('address')} />
        </div>
      </div>
      <div className="flex justify-end">
        <Button type="submit" size="sm" loading={saving}>Guardar</Button>
      </div>
    </form>
  )
}

export default GeneralSettingsForm