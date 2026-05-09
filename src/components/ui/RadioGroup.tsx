import { cn } from '@/utils/cn'
import type { SelectOption } from '@/types/common.types'

interface RadioGroupProps {
  options:    SelectOption[]
  value:      string
  onChange:   (value: string) => void
  label?:     string
  error?:     string
  direction?: 'row' | 'col'
}

const RadioGroup = ({ options, value, onChange, label, error, direction = 'col' }: RadioGroupProps) => (
  <div className="flex flex-col gap-1.5">
    {label && (
      <span className="text-xs font-medium text-light-text dark:text-dark-text">{label}</span>
    )}
    <div className={cn('flex gap-3', direction === 'col' && 'flex-col')}>
      {options.map((opt) => (
        <label key={String(opt.value)} className="flex items-center gap-2 cursor-pointer group">
          <div
            onClick={() => onChange(String(opt.value))}
            className={cn(
              'w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all flex-shrink-0',
              value === String(opt.value)
                ? 'border-amber-main dark:border-amber-gold'
                : 'border-black/20 dark:border-white/20',
            )}
          >
            {value === String(opt.value) && (
              <div className="w-2 h-2 rounded-full bg-amber-main dark:bg-amber-gold" />
            )}
          </div>
          <span className="text-sm text-light-text dark:text-dark-text">{opt.label}</span>
        </label>
      ))}
    </div>
    {error && <p className="text-xs text-danger-main dark:text-red-400">{error}</p>}
  </div>
)

export default RadioGroup