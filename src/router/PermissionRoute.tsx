import { useAuthStore } from '@/stores/auth.store'
import NotFound         from '@/components/feedback/NotFound'

interface PermissionRouteProps {
  module:   string
  children: React.ReactNode
}

const PermissionRoute = ({ module, children }: PermissionRouteProps) => {
  const hasPermission = useAuthStore((s) => s.hasPermission)
  if (!hasPermission(module, 'canAccess')) return <NotFound />
  return <>{children}</>
}

export default PermissionRoute