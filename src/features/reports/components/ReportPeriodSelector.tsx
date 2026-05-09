import { PERIOD_OPTIONS } from '../constants/reports.constants'
import type { PeriodType } from '../types/reports.types'
import { cn } from '@/utils/cn'

interface Props {
  active:   PeriodType
  onChange: (p: PeriodType) => void
}

const ReportPeriodSelector = ({ active, onChange }: Props) => (
  <div className="flex gap-1 p-1 rounded-xl bg-black/5 dark:bg-white/5 w-fit flex-wrap">
    {PERIOD_OPTIONS.filter((o) => o.value !== 'custom').map((opt) => (
      <button
        key={opt.value}
        onClick={() => onChange(opt.value)}
        className={cn(
          'px-3 py-1.5 rounded-lg text-xs font-medium transition-all duration-150',
          active === opt.value
            ? 'bg-white dark:bg-white/15 text-light-text dark:text-white shadow-sm'
            : 'text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-white',
        )}
      >
        {opt.label}
      </button>
    ))}
  </div>
)

export default ReportPeriodSelector