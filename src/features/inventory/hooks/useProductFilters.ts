import { useDebounce } from '@/hooks/useDebounce'
import { useInventoryStore } from '../stores/inventory.store'

export const useProductFilters = () => {
  const { filters, setFilters, setPage } = useInventoryStore()
  const debouncedSearch = useDebounce(filters.search ?? '', 350)

  return {
    filters,
    debouncedSearch,
    setSearch:     (search: string)      => setFilters({ search }),
    setCategory:   (category: string)   => setFilters({ category }),
    setStockStatus:(stockStatus: string) => setFilters({ stockStatus }),
    setExpiryStatus:(expiryStatus: string)=> setFilters({ expiryStatus }),
    setSortBy:     (sortBy: string)      => setFilters({ sortBy }),
    clearFilters:  ()                    => setFilters({ search: '', category: '', stockStatus: '', expiryStatus: '' }),
    setPage,
  }
}