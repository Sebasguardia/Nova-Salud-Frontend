export const MODULES = {
  DASHBOARD:  'dashboard',
  SALES:      'sales',
  CLIENTS:    'clients',
  REPORTS:    'reports',
  INVENTORY:  'inventory',
  AUDIT:      'audit',
  USERS:      'users',
  SETTINGS:   'settings',
} as const

export type ModuleKey = typeof MODULES[keyof typeof MODULES]

export const DEFAULT_MODULES: ModuleKey[] = [
  MODULES.DASHBOARD,
  MODULES.SALES,
  MODULES.CLIENTS,
  MODULES.REPORTS,
]

export const ALL_MODULES: ModuleKey[] = [
  MODULES.DASHBOARD,
  MODULES.SALES,
  MODULES.CLIENTS,
  MODULES.REPORTS,
  MODULES.INVENTORY,
  MODULES.AUDIT,
  MODULES.USERS,
  MODULES.SETTINGS,
]