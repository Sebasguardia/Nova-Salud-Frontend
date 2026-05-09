import { RefreshCw } from 'lucide-react'
import Button from '@/components/ui/Button'

interface ErrorFallbackProps {
  error?:   Error
  onReset?: () => void
}

const ErrorFallback = ({ error, onReset }: ErrorFallbackProps) => (
  <div className="flex flex-col items-center justify-center min-h-[300px] text-center p-8">
    <div className="w-14 h-14 rounded-2xl bg-danger-light dark:bg-red-900/20 flex items-center justify-center mb-4">
      <span className="text-2xl">⚠️</span>
    </div>
    <h3 className="text-sm font-medium text-light-text dark:text-dark-text mb-1.5">
      Algo salió mal
    </h3>
    <p className="text-xs text-light-muted dark:text-dark-muted max-w-xs mb-5">
      {error?.message ?? 'Ocurrió un error inesperado. Intenta recargar la página.'}
    </p>
    {onReset && (
      <Button size="sm" variant="secondary" icon={RefreshCw} onClick={onReset}>
        Reintentar
      </Button>
    )}
  </div>
)

export default ErrorFallback