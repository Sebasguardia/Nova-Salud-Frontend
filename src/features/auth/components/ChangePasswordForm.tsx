import { useForm }  from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Lock } from 'lucide-react'
import { useChangePassword } from '../hooks/useChangePassword'
import { changePasswordSchema, type ChangePasswordFormValues } from '../validations/auth.schemas'
import PasswordStrengthIndicator from './PasswordStrengthIndicator'
import Input  from '@/components/ui/Input'
import Button from '@/components/ui/Button'

const ChangePasswordForm = () => {
  const { changePassword, loading } = useChangePassword()

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm<ChangePasswordFormValues>({
    resolver: zodResolver(changePasswordSchema),
  })

  const newPasswordValue = watch('newPassword') ?? ''

  return (
    <form onSubmit={handleSubmit(changePassword)} className="flex flex-col gap-4">
      <Input
        label="Contraseña actual (tu DNI)"
        type="password"
        placeholder="••••••••"
        icon={Lock}
        error={errors.currentPassword?.message}
        autoComplete="current-password"
        {...register('currentPassword')}
      />

      <div className="flex flex-col gap-1">
        <Input
          label="Nueva contraseña"
          type="password"
          placeholder="Mínimo 8 caracteres"
          icon={Lock}
          error={errors.newPassword?.message}
          autoComplete="new-password"
          {...register('newPassword')}
        />
        <PasswordStrengthIndicator password={newPasswordValue} />
      </div>

      <Input
        label="Confirmar nueva contraseña"
        type="password"
        placeholder="Repite la contraseña"
        icon={Lock}
        error={errors.confirmPassword?.message}
        autoComplete="new-password"
        {...register('confirmPassword')}
      />

      <div className="bg-amber-main/8 dark:bg-amber-gold/8 rounded-lg p-3 mt-1">
        <p className="text-xs text-warning-main dark:text-amber-300 font-medium mb-1">
          Requisitos de contraseña
        </p>
        <ul className="text-xs text-light-muted dark:text-dark-muted space-y-0.5">
          <li className={newPasswordValue.length >= 8 ? 'text-success-main dark:text-green-400' : ''}>
            • Mínimo 8 caracteres
          </li>
          <li className={/[A-Z]/.test(newPasswordValue) ? 'text-success-main dark:text-green-400' : ''}>
            • Al menos una mayúscula
          </li>
          <li className={/[0-9]/.test(newPasswordValue) ? 'text-success-main dark:text-green-400' : ''}>
            • Al menos un número
          </li>
        </ul>
      </div>

      <Button type="submit" fullWidth loading={loading} className="mt-2">
        Establecer nueva contraseña
      </Button>
    </form>
  )
}

export default ChangePasswordForm