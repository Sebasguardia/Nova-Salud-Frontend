export interface SaleItem {
  productId: string
  quantity:  number
}

export interface CartItemUI {
  productId:     string
  commercialName:string
  sku:           string
  salePrice:     number
  currentStock:  number
  quantity:      number
}

export interface ClientInfo {
  id?:   string
  dni:   string
  name:  string
  phone?: string
  pointsBalance?: number
}

export interface SalePayload {
  clientDni?:   string
  clientName?:  string
  clientPhone?: string
  pointsToUse?: number
  notes?:       string
  items:        SaleItem[]
}

export interface SaleDetail {
  id:             string
  saleNumber:     string
  createdAt:      string
  subtotal:       number | string
  discountAmount: number | string
  taxAmount:      number | string
  total:          number | string
  pointsEarned:   number
  pointsUsed:     number
  receiptPath:    string | null
  notes?:         string
  user:   { firstName: string; lastName: string }
  client?: { name: string; dni: string } | null
  items:  Array<{
    quantity:  number
    unitPrice: number | string
    discount:  number | string
    subtotal:  number | string
    product:   { commercialName: string; sku: string }
  }>
}

export interface SaleFilters {
  startDate?: string
  endDate?:   string
  userId?:    string
  clientId?:  string
  page?:      number
  limit?:     number
}

export interface SaleSummary {
  todaySales:    number
  todayRevenue:  number
  averageTicket: number
  date:          string
}