import DatePicker from '@/components/ui/DatePicker'
import Button     from '@/components/ui/Button'
import { X }      from 'lucide-react'
import { useSalesStore } from '../stores/sales.store'

const SaleHistoryFilters = () => {
  const { filters, setFilters } = useSalesStore()

  const hasFilters = !!(filters.startDate || filters.endDate)

  return (
    <div className="flex flex-wrap gap-3 items-end">
      <DatePicker
        label="Desde"
        value={filters.startDate ?? ''}
        onChange={(e) => setFilters({ startDate: e.target.value })}
        className="w-40"
      />
      <DatePicker
        label="Hasta"
        value={filters.endDate ?? ''}
        onChange={(e) => setFilters({ endDate: e.target.value })}
        className="w-40"
      />
      {hasFilters && (
        <Button
          variant="ghost"
          size="sm"
          icon={X}
          onClick={() => setFilters({ startDate: '', endDate: '' })}
        >
          Limpiar
        </Button>
      )}
    </div>
  )
}

export default SaleHistoryFilters