export interface DashboardStats {
  todaySales:     number
  todayRevenue:   number
  averageTicket:  number
  alertsCount:    number
  criticalAlerts: number
  totalProducts:  number
  lowStockCount:  number
}

export interface RevenueChartPoint {
  label:   string
  revenue: number
}

export interface TopProduct {
  productId:    string
  name:         string
  totalQty:     number
  totalRevenue: number
}

export interface StockAlert {
  productId:      string
  commercialName: string
  sku:            string
  currentStock:   number
  minimumStock:   number
  expirationDate: string | null
  stockStatus:    'normal' | 'medium' | 'low' | 'critical'
  expiryStatus:   'ok' | 'soon' | 'very_soon' | 'expired'
  description:    string
}