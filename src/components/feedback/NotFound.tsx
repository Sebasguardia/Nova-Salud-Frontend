import { useNavigate } from 'react-router-dom'
import { Home } from 'lucide-react'
import Button from '@/components/ui/Button'
import { ROUTES } from '@/constants/routes'

const NotFound = () => {
  const navigate = useNavigate()

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center px-6">
      <div className="text-7xl font-bold text-black/8 dark:text-white/8 mb-4 font-display">
        404
      </div>
      <h2 className="text-lg font-medium text-light-text dark:text-dark-text mb-2">
        Página no encontrada
      </h2>
      <p className="text-sm text-light-muted dark:text-dark-muted max-w-xs mb-6">
        La sección que buscas no existe o no tienes permiso para acceder a ella.
      </p>
      <Button icon={Home} onClick={() => navigate(ROUTES.DASHBOARD)}>
        Volver al inicio
      </Button>
    </div>
  )
}

export default NotFound