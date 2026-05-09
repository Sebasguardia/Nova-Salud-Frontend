export const CATEGORIES = [
  'Analgésicos', 'Antiinflamatorios', 'Antibióticos', 'Antihistamínicos',
  'Antifúngicos', 'Antivirales', 'Cardiovasculares', 'Dermatológicos',
  'Digestivos', 'Hormonales', 'Vitaminas y Suplementos', 'Otros',
]

export const PHARMACEUTICAL_FORMS = [
  'Tableta', 'Cápsula', 'Jarabe', 'Suspensión', 'Inyectable',
  'Crema', 'Gel', 'Ungüento', 'Gotas', 'Supositorio',
  'Parche', 'Spray', 'Solución', 'Polvo', 'Otro',
]

export const SALE_UNITS = [
  'Unidad', 'Caja', 'Blíster', 'Frasco', 'Ampolla',
  'Sobre', 'Tubo', 'Pomo', 'Tira', 'Par',
]

export const STOCK_STATUS_CONFIG = {
  normal:   { label: 'Normal',   color: 'bg-success-light text-success-main dark:bg-green-900/30 dark:text-green-400' },
  medium:   { label: 'Medio',    color: 'bg-warning-light text-warning-main dark:bg-amber-900/30 dark:text-amber-300' },
  low:      { label: 'Bajo',     color: 'bg-danger-light  text-danger-main  dark:bg-red-900/30   dark:text-red-400' },
  critical: { label: 'Crítico',  color: 'bg-danger-light  text-danger-main  dark:bg-red-900/30   dark:text-red-400' },
} as const

export const EXPIRY_STATUS_CONFIG = {
  ok:        { label: 'Vigente',       color: 'text-success-main dark:text-green-400' },
  soon:      { label: 'Vence pronto',  color: 'text-warning-main dark:text-amber-300' },
  very_soon: { label: 'Vence en 7d',   color: 'text-danger-main  dark:text-red-400' },
  expired:   { label: 'Vencido',       color: 'text-danger-main  dark:text-red-400' },
} as const