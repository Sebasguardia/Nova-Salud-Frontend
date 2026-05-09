export type AuditModule = 'inventory' | 'sales' | 'users' | 'settings' | 'auth' | 'clients'
export type AuditAction =
  | 'create' | 'update' | 'delete'
  | 'login'  | 'logout'
  | 'password_change' | 'password_reset' | 'permission_change'

export interface AuditEntry {
  id:          string
  userId:      string
  module:      AuditModule
  action:      AuditAction
  entityId:    string | null
  entityName:  string | null
  description: string
  before:      Record<string, unknown> | null
  after:       Record<string, unknown> | null
  ipAddress:   string | null
  createdAt:   string
  user: { firstName: string; lastName: string; email: string }
}

export interface AuditFilters {
  userId?:    string
  module?:    string
  action?:    string
  startDate?: string
  endDate?:   string
  page?:      number
  limit?:     number
}