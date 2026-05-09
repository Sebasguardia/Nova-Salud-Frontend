export interface Client {
  id:                string
  dni:               string
  name:              string
  phone:             string | null
  email:             string | null
  pointsBalance:     number
  pointsAccumulated: number
  pointsUsed:        number
  createdAt:         string
  updatedAt:         string
  totalPurchases:    number
  totalSpent:        number
  firstPurchase:     string | null
  lastPurchase:      string | null
}

export interface ClientHistory {
  id:           string
  saleNumber:   string
  createdAt:    string
  total:        number | string
  pointsEarned: number
  pointsUsed:   number
  items: Array<{
    productName: string
    quantity:    number
    unitPrice:   number | string
    subtotal:    number | string
  }>
}

export interface ClientPoints {
  pointsBalance:     number
  pointsAccumulated: number
  pointsUsed:        number
}

export interface ClientFilters {
  search?: string
  page?:   number
  limit?:  number
}

export interface UpdateClientPayload {
  name?:  string
  phone?: string
  email?: string
}