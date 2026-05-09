import { useAuthStore } from '@/stores/auth.store'

export const usePermission = (module: string) => {
  const hasPermission = useAuthStore((s) => s.hasPermission)
  const user          = useAuthStore((s) => s.user)

  return {
    canAccess: hasPermission(module, 'canAccess'),
    canCreate: hasPermission(module, 'canCreate'),
    canEdit:   hasPermission(module, 'canEdit'),
    canDelete: hasPermission(module, 'canDelete'),
    isAdmin:   user?.role === 'ADMIN',
  }
}