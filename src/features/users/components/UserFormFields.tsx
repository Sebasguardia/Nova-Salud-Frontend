import { type UseFormReturn } from 'react-hook-form'
import Input  from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import type { CreateUserFormValues } from '../validations/user.schemas'

const ROLE_OPTIONS = [
  { label: 'Usuario',         value: 'USER' },
  { label: 'Administrador',   value: 'ADMIN' },
]

interface Props { form: UseFormReturn<CreateUserFormValues>; isEditing?: boolean }

const UserFormFields = ({ form, isEditing }: Props) => {
  const { register, formState: { errors }, setValue, watch } = form

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
      <Input label="Nombre *"   error={errors.firstName?.message} {...register('firstName')} />
      <Input label="Apellido *" error={errors.lastName?.message}  {...register('lastName')} />
      <Input label="Correo *"   type="email" error={errors.email?.message} {...register('email')} />
      <Input
        label="DNI *"
        placeholder="8 dígitos"
        error={errors.dni?.message}
        disabled={isEditing}
        className="font-mono"
        {...register('dni')}
      />
      <Input label="Teléfono"   {...register('phone')} />
      <Input label="Cargo *"    error={errors.position?.message} {...register('position')} />
      {!isEditing && (
        <div className="sm:col-span-2">
          <Select
            label="Rol"
            options={ROLE_OPTIONS}
            value={watch('role') ?? 'USER'}
            onChange={(e) => setValue('role', e.target.value as 'ADMIN' | 'USER')}
          />
        </div>
      )}
    </div>
  )
}

export default UserFormFields