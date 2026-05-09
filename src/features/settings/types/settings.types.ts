export interface SystemSettings {
  botica_name:    string
  ruc:            string
  address:        string
  igv_rate:       string
  points_per_sol: string
  points_value:   string
  [key: string]:  string
}

export type DiscountType =
  | 'PERCENTAGE' | 'FIXED_AMOUNT' | 'BY_PRODUCT'
  | 'BY_CATEGORY' | 'BY_QUANTITY' | 'BY_MINIMUM_AMOUNT' | 'BY_LOYALTY_POINTS'

export interface DiscountRule {
  id:        string
  name:      string
  type:      DiscountType
  value:     number | string
  condition: string | null
  isActive:  boolean
  priority:  number
  createdAt: string
  updatedAt: string
}

export interface CreateDiscountRulePayload {
  name:       string
  type:       DiscountType
  value:      number
  condition?: string
  isActive?:  boolean
  priority?:  number
}