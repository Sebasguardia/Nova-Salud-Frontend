import { useUserForm }   from '../hooks/useUserForm'
import UserFormFields    from './UserFormFields'
import Button from '@/components/ui/Button'
import type { UserData } from '../types/users.types'

interface Props {
  user?:      UserData | null
  onSuccess?: () => void
  onCancel?:  () => void
}

const UserForm = ({ user, onSuccess, onCancel }: Props) => {
  const { form, onSubmit, loading, isEditing } = useUserForm(user, onSuccess)

  return (
    <form onSubmit={form.handleSubmit(onSubmit)} className="flex flex-col gap-4">
      <UserFormFields form={form} isEditing={isEditing} />
      <div className="flex justify-end gap-2 pt-2 border-t border-black/8 dark:border-white/8">
        {onCancel && (
          <Button type="button" variant="secondary" size="sm" onClick={onCancel}>
            Cancelar
          </Button>
        )}
        <Button type="submit" size="sm" loading={loading}>
          {isEditing ? 'Guardar cambios' : 'Crear usuario'}
        </Button>
      </div>
    </form>
  )
}

export default UserForm