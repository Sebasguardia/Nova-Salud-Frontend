import { create } from 'zustand'
import type { SaleDetail, SaleFilters } from '../types/sales.types'

interface SalesState {
  sales:      SaleDetail[]
  filters:    SaleFilters
  page:       number
  totalPages: number
  total:      number
  setSales:   (sales: SaleDetail[], total: number, totalPages: number) => void
  setFilters: (f: Partial<SaleFilters>) => void
  setPage:    (page: number) => void
}

export const useSalesStore = create<SalesState>((set) => ({
  sales:      [],
  filters:    { page: 1, limit: 20 },
  page:       1,
  totalPages: 1,
  total:      0,

  setSales:   (sales, total, totalPages) => set({ sales, total, totalPages }),
  setFilters: (f) => set((s) => ({ filters: { ...s.filters, ...f }, page: 1 })),
  setPage:    (page) => set({ page }),
}))