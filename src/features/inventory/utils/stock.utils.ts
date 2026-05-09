import type { StockStatus } from '../types/inventory.types'
import { STOCK_STATUS_CONFIG } from '../constants/inventory.constants'

export const getStockStatus = (current: number, minimum: number): StockStatus => {
  if (current === 0)               return 'critical'
  if (current <= minimum * 0.5)   return 'low'
  if (current <= minimum)         return 'medium'
  return 'normal'
}

export const getStockConfig = (status: StockStatus) => STOCK_STATUS_CONFIG[status]