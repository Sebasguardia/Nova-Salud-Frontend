import { Lock } from 'lucide-react'
import { useProfilePassword } from '../hooks/useProfilePassword'
import  PasswordStrengthIndicator  from '@/features/auth/components/PasswordStrengthIndicator'
import Input  from '@/components/ui/Input'
import Button from '@/components/ui/Button'

const ChangePasswordForm = () => {
  const { form, changePassword, loading } = useProfilePassword()
  const { register, handleSubmit, watch, formState: { errors } } = form
  const newPwd = watch('newPassword') ?? ''

  return (
    <form onSubmit={handleSubmit(changePassword)} className="flex flex-col gap-4">
      <Input
        label="Contraseña actual"
        type="password"
        icon={Lock}
        error={errors.currentPassword?.message}
        autoComplete="current-password"
        {...register('currentPassword')}
      />
      <div className="flex flex-col gap-1">
        <Input
          label="Nueva contraseña"
          type="password"
          icon={Lock}
          error={errors.newPassword?.message}
          autoComplete="new-password"
          {...register('newPassword')}
        />
        <PasswordStrengthIndicator password={newPwd} />
      </div>
      <Input
        label="Confirmar nueva contraseña"
        type="password"
        icon={Lock}
        error={errors.confirmPassword?.message}
        autoComplete="new-password"
        {...register('confirmPassword')}
      />
      <div className="flex justify-end">
        <Button type="submit" size="sm" loading={loading}>Cambiar contraseña</Button>
      </div>
    </form>
  )
}

export default ChangePasswordForm