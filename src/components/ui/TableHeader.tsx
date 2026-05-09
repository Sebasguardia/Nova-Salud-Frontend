import { cn } from '@/utils/cn'
import { ChevronUp, ChevronDown } from 'lucide-react'

export interface Column {
  key:       string
  label:     string
  sortable?: boolean
  width?:    string
  align?:    'left' | 'center' | 'right'
}

interface TableHeaderProps {
  columns:    Column[]
  sortKey?:   string
  sortDir?:   'asc' | 'desc'
  onSort?:    (key: string) => void
}

const TableHeader = ({ columns, sortKey, sortDir, onSort }: TableHeaderProps) => (
  <thead>
    <tr className="border-b border-black/8 dark:border-white/8">
      {columns.map((col) => (
        <th
          key={col.key}
          style={{ width: col.width }}
          className={cn(
            'px-4 py-3 text-xs font-medium text-light-muted dark:text-dark-muted whitespace-nowrap',
            col.align === 'center' && 'text-center',
            col.align === 'right'  && 'text-right',
            !col.align             && 'text-left',
            col.sortable           && 'cursor-pointer select-none hover:text-light-text dark:hover:text-dark-text transition-colors',
          )}
          onClick={() => col.sortable && onSort?.(col.key)}
        >
          <span className="inline-flex items-center gap-1">
            {col.label}
            {col.sortable && sortKey === col.key && (
              sortDir === 'asc'
                ? <ChevronUp size={12} />
                : <ChevronDown size={12} />
            )}
          </span>
        </th>
      ))}
    </tr>
  </thead>
)

export default TableHeader