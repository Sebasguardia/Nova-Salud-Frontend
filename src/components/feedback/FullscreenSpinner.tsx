import Spinner from './Spinner'

const FullscreenSpinner = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-light-bg/80 dark:bg-dark-bg/80 backdrop-blur-sm">
    <div className="flex flex-col items-center gap-3">
      <Spinner size="lg" />
      <span className="text-sm text-light-muted dark:text-dark-muted">Cargando...</span>
    </div>
  </div>
)

export default FullscreenSpinner