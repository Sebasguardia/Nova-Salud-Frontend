import { useState } from 'react'
import type { AuditFilters } from '../types/audit.types'

export const useAuditFilters = () => {
  const [filters, setFiltersState] = useState<AuditFilters>({ page: 1, limit: 50 })

  const setFilters = (f: Partial<AuditFilters>) =>
    setFiltersState((prev) => ({ ...prev, ...f, page: 1 }))

  const clearFilters = () =>
    setFiltersState({ page: 1, limit: 50 })

  return { filters, setFilters, clearFilters }
}