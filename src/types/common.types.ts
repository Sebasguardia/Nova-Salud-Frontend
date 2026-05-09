export interface SelectOption<T = string> {
  label: string
  value: T
}

export interface TableColumn<T> {
  key: keyof T | string
  label: string
  sortable?: boolean
  width?: string
  render?: (row: T) => React.ReactNode
}

export interface PaginationState {
  page: number
  limit: number
  total: number
  totalPages: number
}

export type StockStatus = 'normal' | 'medium' | 'low' | 'critical'
export type ExpiryStatus = 'ok' | 'soon' | 'very_soon' | 'expired'

export type ThemeMode = 'light' | 'dark'