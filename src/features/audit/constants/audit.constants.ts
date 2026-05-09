import type { SelectOption } from '@/types/common.types'

export const MODULE_OPTIONS: SelectOption[] = [
  { label: 'Todos los módulos', value: '' },
  { label: 'Inventario',        value: 'inventory' },
  { label: 'Ventas',            value: 'sales' },
  { label: 'Usuarios',          value: 'users' },
  { label: 'Configuración',     value: 'settings' },
  { label: 'Autenticación',     value: 'auth' },
  { label: 'Clientes',          value: 'clients' },
]

export const ACTION_OPTIONS: SelectOption[] = [
  { label: 'Todas las acciones',   value: '' },
  { label: 'Crear',                value: 'create' },
  { label: 'Actualizar',           value: 'update' },
  { label: 'Eliminar',             value: 'delete' },
  { label: 'Iniciar sesión',       value: 'login' },
  { label: 'Cambio de contraseña', value: 'password_change' },
  { label: 'Reset de contraseña',  value: 'password_reset' },
  { label: 'Cambio de permisos',   value: 'permission_change' },
]

export const MODULE_COLORS: Record<string, string> = {
  inventory:  'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300',
  sales:      'bg-success-light text-success-main dark:bg-green-900/20 dark:text-green-400',
  users:      'bg-warning-light text-warning-main dark:bg-amber-900/20 dark:text-amber-300',
  settings:   'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300',
  auth:       'bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-white/60',
  clients:    'bg-pink-50 text-pink-700 dark:bg-pink-900/20 dark:text-pink-300',
}

export const ACTION_COLORS: Record<string, string> = {
  create:            'bg-success-light text-success-main dark:bg-green-900/20 dark:text-green-400',
  update:            'bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-300',
  delete:            'bg-danger-light text-danger-main dark:bg-red-900/20 dark:text-red-400',
  login:             'bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-white/60',
  logout:            'bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-white/60',
  password_change:   'bg-warning-light text-warning-main dark:bg-amber-900/20 dark:text-amber-300',
  password_reset:    'bg-warning-light text-warning-main dark:bg-amber-900/20 dark:text-amber-300',
  permission_change: 'bg-purple-50 text-purple-700 dark:bg-purple-900/20 dark:text-purple-300',
}

export const ACTION_LABELS: Record<string, string> = {
  create:            'Crear',
  update:            'Actualizar',
  delete:            'Eliminar',
  login:             'Inicio sesión',
  logout:            'Cierre sesión',
  password_change:   'Cambio clave',
  password_reset:    'Reset clave',
  permission_change: 'Permisos',
}

export const MODULE_LABELS: Record<string, string> = {
  inventory: 'Inventario',
  sales:     'Ventas',
  users:     'Usuarios',
  settings:  'Configuración',
  auth:      'Autenticación',
  clients:   'Clientes',
}