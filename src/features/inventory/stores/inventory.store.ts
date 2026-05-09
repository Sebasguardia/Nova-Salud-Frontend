import { create } from 'zustand'
import type { Product, ProductFilters } from '../types/inventory.types'

interface InventoryState {
  products:   Product[]
  filters:    ProductFilters
  page:       number
  totalPages: number
  total:      number
  setProducts:(products: Product[], total: number, totalPages: number) => void
  setFilters: (filters: Partial<ProductFilters>) => void
  setPage:    (page: number) => void
  reset:      () => void
}

const defaultFilters: ProductFilters = {
  search: '', category: '', stockStatus: '', expiryStatus: '',
  sortBy: 'commercialName', page: 1, limit: 20,
}

export const useInventoryStore = create<InventoryState>((set) => ({
  products:   [],
  filters:    defaultFilters,
  page:       1,
  totalPages: 1,
  total:      0,

  setProducts: (products, total, totalPages) =>
    set({ products, total, totalPages }),

  setFilters: (f) =>
    set((s) => ({ filters: { ...s.filters, ...f }, page: 1 })),

  setPage: (page) => set({ page }),

  reset: () =>
    set({ products: [], filters: defaultFilters, page: 1, totalPages: 1, total: 0 }),
}))