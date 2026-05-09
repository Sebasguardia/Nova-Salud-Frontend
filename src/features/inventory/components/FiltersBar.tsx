import { Search, X } from 'lucide-react'
import Input  from '@/components/ui/Input'
import Select from '@/components/ui/Select'
import Button from '@/components/ui/Button'
import { CATEGORY_OPTIONS } from '../constants/product.form.fields'
import { useProductFilters } from '../hooks/useProductFilters'
import type { SelectOption } from '@/types/common.types'

const STOCK_OPTIONS: SelectOption[] = [
  { label: 'Todos los estados', value: '' },
  { label: 'Normal',            value: 'normal' },
  { label: 'Medio',             value: 'medium' },
  { label: 'Bajo',              value: 'low' },
  { label: 'Crítico',           value: 'critical' },
]

const EXPIRY_OPTIONS: SelectOption[] = [
  { label: 'Todos',             value: '' },
  { label: 'Vigentes',          value: 'ok' },
  { label: 'Vence pronto',      value: 'soon' },
  { label: 'Vence en 7 días',   value: 'very_soon' },
  { label: 'Vencidos',          value: 'expired' },
]

const FiltersBar = () => {
  const { filters, setSearch, setCategory, setStockStatus, setExpiryStatus, clearFilters } = useProductFilters()

  const hasFilters = !!(filters.search || filters.category || filters.stockStatus || filters.expiryStatus)

  return (
    <div className="flex flex-wrap gap-3 items-end">
      <div className="flex-1 min-w-[200px] max-w-xs">
        <Input
          placeholder="Buscar nombre, SKU..."
          icon={Search}
          value={filters.search ?? ''}
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      <Select
        options={[{ label: 'Todas las categorías', value: '' }, ...CATEGORY_OPTIONS]}
        value={filters.category ?? ''}
        onChange={(e) => setCategory(e.target.value)}
        className="w-44"
      />

      <Select
        options={STOCK_OPTIONS}
        value={filters.stockStatus ?? ''}
        onChange={(e) => setStockStatus(e.target.value)}
        className="w-44"
      />

      <Select
        options={EXPIRY_OPTIONS}
        value={filters.expiryStatus ?? ''}
        onChange={(e) => setExpiryStatus(e.target.value)}
        className="w-44"
      />

      {hasFilters && (
        <Button variant="ghost" size="sm" icon={X} onClick={clearFilters}>
          Limpiar
        </Button>
      )}
    </div>
  )
}

export default FiltersBar