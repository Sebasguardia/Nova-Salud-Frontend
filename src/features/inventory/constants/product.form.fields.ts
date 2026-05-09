import { CATEGORIES, PHARMACEUTICAL_FORMS, SALE_UNITS } from './inventory.constants'
import type { SelectOption } from '@/types/common.types'

export const CATEGORY_OPTIONS: SelectOption[] = CATEGORIES.map((c) => ({ label: c, value: c }))
export const FORM_OPTIONS:     SelectOption[] = PHARMACEUTICAL_FORMS.map((f) => ({ label: f, value: f }))
export const UNIT_OPTIONS:     SelectOption[] = SALE_UNITS.map((u) => ({ label: u, value: u.toLowerCase() }))

export const BOOL_OPTIONS: SelectOption[] = [
  { label: 'Sí (aplica IGV)', value: 'true' },
  { label: 'No',              value: 'false' },
]