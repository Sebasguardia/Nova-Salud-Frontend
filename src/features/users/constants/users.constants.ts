import { ALL_MODULES } from '@/constants/permissions'

export const ROLE_OPTIONS = [
  { label: 'Todos los roles', value: '' },
  { label: 'Administrador',   value: 'ADMIN' },
  { label: 'Usuario',         value: 'USER' },
]

export const PERMISSION_TYPES = [
  { key: 'canAccess', label: 'Ver' },
  { key: 'canCreate', label: 'Crear' },
  { key: 'canEdit',   label: 'Editar' },
  { key: 'canDelete', label: 'Eliminar' },
] as const

export const MODULE_LABELS: Record<string, string> = {
  dashboard:  'Dashboard',
  sales:      'Ventas',
  clients:    'Clientes',
  reports:    'Reportes',
  inventory:  'Inventario',
  audit:      'Auditoría',
  users:      'Usuarios',
  settings:   'Configuración',
}

export { ALL_MODULES }