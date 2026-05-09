import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Mail, Lock } from 'lucide-react'
import { useLogin } from '../hooks/useLogin'
import { loginSchema, type LoginFormValues } from '../validations/auth.schemas'
import Input  from '@/components/ui/Input'
import Button from '@/components/ui/Button'

const LoginForm = () => {
  const { login, loading } = useLogin()

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormValues>({ resolver: zodResolver(loginSchema) })

  return (
    <form onSubmit={handleSubmit(login)} className="flex flex-col gap-4">
      <Input
        label="Correo electrónico"
        type="email"
        placeholder="correo@botica.com"
        icon={Mail}
        autoComplete="email"
        error={errors.email?.message}
        {...register('email')}
      />

      <Input
        label="Contraseña"
        type="password"
        placeholder="Tu contraseña"
        icon={Lock}
        autoComplete="current-password"
        error={errors.password?.message}
        {...register('password')}
      />

      <Button
        type="submit"
        fullWidth
        loading={loading}
        className="mt-2"
      >
        Ingresar al sistema
      </Button>

      <p className="text-xs text-center text-light-muted dark:text-dark-muted mt-1">
        Solo el administrador puede crear cuentas.
      </p>
    </form>
  )
}

export default LoginForm