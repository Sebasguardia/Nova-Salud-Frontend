import { format, formatDistanceToNow, isValid, parseISO } from 'date-fns'
import { es } from 'date-fns/locale'

export const formatDate = (date: string | Date, pattern = 'dd/MM/yyyy'): string => {
  const d = typeof date === 'string' ? parseISO(date) : date
  if (!isValid(d)) return '—'
  return format(d, pattern, { locale: es })
}

export const formatDateTime = (date: string | Date): string =>
  formatDate(date, 'dd/MM/yyyy HH:mm')

export const formatRelative = (date: string | Date): string => {
  const d = typeof date === 'string' ? parseISO(date) : date
  if (!isValid(d)) return '—'
  return formatDistanceToNow(d, { addSuffix: true, locale: es })
}

export const formatShortDate = (date: string | Date): string =>
  formatDate(date, 'dd MMM yyyy')