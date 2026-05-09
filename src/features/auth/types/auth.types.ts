export interface LoginCredentials {
  email:    string
  password: string
}

export interface ChangePasswordPayload {
  currentPassword: string
  newPassword:     string
  confirmPassword: string
}

export interface AuthResponse {
  token:              string
  mustChangePassword: boolean
  user: {
    id:          string
    firstName:   string
    lastName:    string
    email:       string
    role:        'ADMIN' | 'USER'
    permissions: Array<{
      module:    string
      canAccess: boolean
      canCreate: boolean
      canEdit:   boolean
      canDelete: boolean
    }>
  }
}