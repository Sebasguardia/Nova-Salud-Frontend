import { type UseFormReturn } from 'react-hook-form'
import Input  from '@/components/ui/Input'
import Button from '@/components/ui/Button'
import type { UpdateProfileValues } from '../validations/profile.schemas'

interface Props {
  form:   UseFormReturn<UpdateProfileValues>
  onSave: (data: UpdateProfileValues) => void
  saving: boolean
}

const ProfileInfoForm = ({ form, onSave, saving }: Props) => {
  const { register, handleSubmit, formState: { errors } } = form

  return (
    <form onSubmit={handleSubmit(onSave)} className="flex flex-col gap-4">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <Input label="Nombre *"   error={errors.firstName?.message} {...register('firstName')} />
        <Input label="Apellido *" error={errors.lastName?.message}  {...register('lastName')} />
        <Input label="Correo *"   type="email" error={errors.email?.message} {...register('email')} />
        <Input label="Teléfono"   {...register('phone')} />
      </div>
      <div className="flex justify-end">
        <Button type="submit" size="sm" loading={saving}>Guardar cambios</Button>
      </div>
    </form>
  )
}

export default ProfileInfoForm