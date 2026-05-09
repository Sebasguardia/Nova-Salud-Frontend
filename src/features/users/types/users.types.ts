export type Role = 'ADMIN' | 'USER'

export interface UserPermission {
  module:    string
  canAccess: boolean
  canCreate: boolean
  canEdit:   boolean
  canDelete: boolean
}

export interface UserData {
  id:                 string
  firstName:          string
  lastName:           string
  email:              string
  dni:                string
  phone:              string | null
  position:           string
  role:               Role
  isActive:           boolean
  mustChangePassword: boolean
  createdAt:          string
  lastLogin:          string | null
  permissions:        UserPermission[]
}

export interface CreateUserPayload {
  firstName: string
  lastName:  string
  email:     string
  dni:       string
  phone?:    string
  position:  string
  role?:     Role
}

export interface UserFilters {
  search?: string
  role?:   Role | ''
  page?:   number
  limit?:  number
}