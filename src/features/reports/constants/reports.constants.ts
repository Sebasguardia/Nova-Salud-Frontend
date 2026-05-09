import type { PeriodType } from '../types/reports.types'
import type { SelectOption } from '@/types/common.types'

export const PERIOD_OPTIONS: SelectOption<PeriodType>[] = [
  { label: 'Hoy',        value: 'today' },
  { label: 'Esta semana',value: 'week' },
  { label: 'Este mes',   value: 'month' },
  { label: 'Trimestre',  value: 'quarter' },
  { label: 'Rango personalizado', value: 'custom' },
]

export const CHART_STROKE_WIDTH = 2

export const CHART_DOT_RADIUS   = 3