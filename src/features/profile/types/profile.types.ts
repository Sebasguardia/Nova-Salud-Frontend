export interface ProfileData {
  id:                string
  firstName:         string
  lastName:          string
  email:             string
  dni:               string
  phone:             string | null
  position:          string
  role:              'ADMIN' | 'USER'
  mustChangePassword:boolean
  isActive:          boolean
  createdAt:         string
  lastLogin:         string | null
  permissions: Array<{
    module:    string
    canAccess: boolean
    canCreate: boolean
    canEdit:   boolean
    canDelete: boolean
  }>
}

export interface UpdateProfilePayload {
  firstName?: string
  lastName?:  string
  email?:     string
  phone?:     string
}