export type StockStatus  = 'normal' | 'medium' | 'low' | 'critical'
export type ExpiryStatus = 'ok' | 'soon' | 'very_soon' | 'expired'

export interface Product {
  id:                string
  commercialName:    string
  genericName:       string | null
  description:       string | null
  category:          string
  pharmaceuticalForm:string | null
  concentration:     string | null
  presentation:      string | null
  laboratory:        string | null
  purchasePrice:     number | string
  salePrice:         number | string
  currentStock:      number
  minimumStock:      number
  expirationDate:    string | null
  lot:               string | null
  sku:               string
  barcode:           string | null
  physicalLocation:  string | null
  taxApplicable:     boolean
  saleUnit:          string
  imageUrl:          string | null
  isActive:          boolean
  createdAt:         string
  updatedAt:         string
  stockStatus:       StockStatus
  expiryStatus:      ExpiryStatus
}

export interface ProductFilters {
  search?:            string
  category?:          string
  pharmaceuticalForm?: string
  laboratory?:        string
  stockStatus?:       string
  expiryStatus?:      string
  sortBy?:            string
  page?:              number
  limit?:             number
}

export interface CreateProductPayload {
  commercialName:    string
  genericName?:      string
  description?:      string
  category:          string
  pharmaceuticalForm?: string
  concentration?:    string
  presentation?:     string
  laboratory?:       string
  purchasePrice:     number
  salePrice:         number
  currentStock:      number
  minimumStock:      number
  expirationDate?:   string
  lot?:              string
  sku:               string
  barcode?:          string
  physicalLocation?: string
  taxApplicable?:    boolean
  saleUnit?:         string
}

export type UpdateProductPayload = Partial<CreateProductPayload>