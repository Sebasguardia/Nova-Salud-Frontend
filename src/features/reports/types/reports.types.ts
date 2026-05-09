export type PeriodType = 'today' | 'week' | 'month' | 'quarter' | 'custom'

export interface ReportFilters {
  period?:    PeriodType
  startDate?: string
  endDate?:   string
  userId?:    string
}

export interface SalesReportData {
  totalRevenue:   number
  totalSales:     number
  averageTicket:  number
  totalDiscounts: number
  chartData:      Array<{ label: string; revenue: number; sales: number }>
}

export interface TopProduct {
  productId:    string
  name:         string
  totalQty:     number
  totalRevenue: number
}

export interface InventoryStatus {
  total:    number
  normal:   number
  medium:   number
  low:      number
  critical: number
}

export interface TopClient {
  clientId:       string
  name:           string
  dni:            string
  totalPurchases: number
  totalSpent:     number
}

export interface PointsSummary {
  totalEarned: number
  totalUsed:   number
}