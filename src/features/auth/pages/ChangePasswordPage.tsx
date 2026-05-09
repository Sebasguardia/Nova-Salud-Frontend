import { useAuthStore } from '@/stores/auth.store'
import AuthLayout       from '@/components/layout/AuthLayout'
import AuthCard         from '../components/AuthCard'
import ChangePasswordForm from '../components/ChangePasswordForm'

const ChangePasswordPage = () => {
  const user = useAuthStore((s) => s.user)

  return (
    <AuthLayout>
      <AuthCard
        title="Cambia tu contraseña"
        description={
          user
            ? `Hola ${user.firstName}, es tu primer acceso. Por seguridad debes establecer una nueva contraseña.`
            : 'Establece una nueva contraseña para continuar.'
        }
      >
        <ChangePasswordForm />
      </AuthCard>
    </AuthLayout>
  )
}

export default ChangePasswordPage