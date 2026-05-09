import AuthLayout from '@/components/layout/AuthLayout'
import AuthCard   from '../components/AuthCard'
import LoginForm  from '../components/LoginForm'

const LoginPage = () => (
  <AuthLayout>
    <AuthCard
      title="Iniciar sesión"
      description="Ingresa tus credenciales para acceder al sistema"
    >
      <LoginForm />
    </AuthCard>
  </AuthLayout>
)

export default LoginPage