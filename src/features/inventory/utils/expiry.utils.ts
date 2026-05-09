import { isPast, isBefore, addDays, isValid, parseISO } from 'date-fns'
import type { ExpiryStatus } from '../types/inventory.types'
import { EXPIRY_STATUS_CONFIG } from '../constants/inventory.constants'

export const getExpiryStatus = (date: string | null | undefined): ExpiryStatus => {
  if (!date) return 'ok'
  const d = parseISO(date)
  if (!isValid(d))                              return 'ok'
  if (isPast(d))                                return 'expired'
  if (isBefore(d, addDays(new Date(), 7)))      return 'very_soon'
  if (isBefore(d, addDays(new Date(), 30)))     return 'soon'
  return 'ok'
}

export const getExpiryConfig = (status: ExpiryStatus) => EXPIRY_STATUS_CONFIG[status]