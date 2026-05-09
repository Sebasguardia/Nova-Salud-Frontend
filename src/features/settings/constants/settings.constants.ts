import type { SelectOption } from '@/types/common.types'

export const DISCOUNT_TYPE_OPTIONS: SelectOption[] = [
  { label: 'Porcentaje global',         value: 'PERCENTAGE' },
  { label: 'Monto fijo',                value: 'FIXED_AMOUNT' },
  { label: 'Por monto mínimo de compra',value: 'BY_MINIMUM_AMOUNT' },
  { label: 'Por cantidad de producto',  value: 'BY_QUANTITY' },
  { label: 'Por categoría',             value: 'BY_CATEGORY' },
  { label: 'Por producto específico',   value: 'BY_PRODUCT' },
  { label: 'Por puntos de fidelización',value: 'BY_LOYALTY_POINTS' },
]

export const DISCOUNT_TYPE_LABELS: Record<string, string> = {
  PERCENTAGE:        'Porcentaje global',
  FIXED_AMOUNT:      'Monto fijo',
  BY_MINIMUM_AMOUNT: 'Por monto mínimo',
  BY_QUANTITY:       'Por cantidad',
  BY_CATEGORY:       'Por categoría',
  BY_PRODUCT:        'Por producto',
  BY_LOYALTY_POINTS: 'Puntos',
}