import { X }      from 'lucide-react'
import Select      from '@/components/ui/Select'
import DatePicker  from '@/components/ui/DatePicker'
import Button      from '@/components/ui/Button'
import { MODULE_OPTIONS, ACTION_OPTIONS } from '../constants/audit.constants'
import type { AuditFilters as Filters }   from '../types/audit.types'

interface Props {
  filters:    Filters
  onChange:   (f: Partial<Filters>) => void
  onClear:    () => void
}

const AuditFilters = ({ filters, onChange, onClear }: Props) => {
  const hasFilters = !!(filters.module || filters.action || filters.startDate || filters.endDate)

  return (
    <div className="flex flex-wrap gap-3 items-end">
      <Select
        options={MODULE_OPTIONS}
        value={filters.module ?? ''}
        onChange={(e) => onChange({ module: e.target.value })}
        className="w-44"
      />
      <Select
        options={ACTION_OPTIONS}
        value={filters.action ?? ''}
        onChange={(e) => onChange({ action: e.target.value })}
        className="w-44"
      />
      <DatePicker
        label="Desde"
        value={filters.startDate ?? ''}
        onChange={(e) => onChange({ startDate: e.target.value })}
        className="w-36"
      />
      <DatePicker
        label="Hasta"
        value={filters.endDate ?? ''}
        onChange={(e) => onChange({ endDate: e.target.value })}
        className="w-36"
      />
      {hasFilters && (
        <Button variant="ghost" size="sm" icon={X} onClick={onClear}>
          Limpiar
        </Button>
      )}
    </div>
  )
}

export default AuditFilters