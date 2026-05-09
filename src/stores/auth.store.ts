import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { UserSession, Permission } from '@/types/user.types'

interface AuthState {
  user:              UserSession | null
  token:             string | null
  isAuthenticated:   boolean
  setAuth:           (user: UserSession, token: string) => void
  updateUser:        (user: Partial<UserSession>) => void
  logout:            () => void
  hasPermission:     (module: string, action?: keyof Omit<Permission, 'module'>) => boolean
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set, get) => ({
      user:            null,
      token:           null,
      isAuthenticated: false,

      setAuth: (user, token) =>
        set({ user, token, isAuthenticated: true }),

      updateUser: (partial) =>
        set((s) => ({ user: s.user ? { ...s.user, ...partial } : null })),

      logout: () =>
        set({ user: null, token: null, isAuthenticated: false }),

      hasPermission: (module, action = 'canAccess') => {
        const user = get().user

        if (!user) return false

        if (user.role === 'ADMIN') return true

        return (
          user.permissions?.find((p) => p.module === module)?.[action] ?? false
        )
      },
    }),
    { name: 'auth-storage' },
  ),
)