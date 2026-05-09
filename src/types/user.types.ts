export type Role = 'ADMIN' | 'USER'

export interface Permission {
  module: string
  canAccess: boolean
  canCreate: boolean
  canEdit: boolean
  canDelete: boolean
}

export interface UserSession {
  id: string
  firstName: string
  lastName: string
  email: string
  role: Role
  mustChangePassword: boolean
  permissions: Permission[]
}