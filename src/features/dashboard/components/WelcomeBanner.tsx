import { useAuthStore } from '@/stores/auth.store'

const getGreeting = () => {
  const h = new Date().getHours()
  if (h < 12) return 'Buenos días'
  if (h < 18) return 'Buenas tardes'
  return 'Buenas noches'
}

const WelcomeBanner = () => {
  const user = useAuthStore((s) => s.user)

  return (
    <div className="flex flex-col gap-0.5">
      <p className="text-xs text-light-muted dark:text-dark-muted">
        {getGreeting()},
      </p>
      <h2 className="text-lg font-semibold text-light-text dark:text-dark-text font-display">
        {user ? `${user.firstName} ${user.lastName}` : 'Bienvenido'} 👋
      </h2>
      <p className="text-xs text-light-muted dark:text-dark-muted">
        {new Date().toLocaleDateString('es-PE', {
          weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
        })}
      </p>
    </div>
  )
}

export default WelcomeBanner 