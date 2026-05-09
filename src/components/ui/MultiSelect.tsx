import { useState, useRef } from 'react'
import { ChevronDown, X } from 'lucide-react'
import { cn } from '@/utils/cn'
import { useOnClickOutside } from '@/hooks/useOnClickOutside'
import type { SelectOption } from '@/types/common.types'

interface MultiSelectProps {
  options:     SelectOption[]
  value:       string[]
  onChange:    (values: string[]) => void
  label?:      string
  placeholder?: string
  error?:      string
}

const MultiSelect = ({ options, value, onChange, label, placeholder = 'Seleccionar...', error }: MultiSelectProps) => {
  const [open, setOpen] = useState(false)
  const ref = useRef<HTMLDivElement>(null)
  useOnClickOutside(ref, () => setOpen(false))

  const toggle = (val: string) => {
    onChange(value.includes(val) ? value.filter((v) => v !== val) : [...value, val])
  }

  const selectedLabels = options.filter((o) => value.includes(String(o.value)))

  return (
    <div className="flex flex-col gap-1" ref={ref}>
      {label && <span className="text-xs font-medium text-light-text dark:text-dark-text">{label}</span>}
      <div
        className={cn('input-base min-h-9 px-3 py-1.5 flex flex-wrap gap-1.5 items-center cursor-pointer', error && 'border-danger-main')}
        onClick={() => setOpen(!open)}
      >
        {selectedLabels.length === 0 && (
          <span className="text-sm text-light-muted dark:text-dark-muted">{placeholder}</span>
        )}
        {selectedLabels.map((o) => (
          <span
            key={String(o.value)}
            className="inline-flex items-center gap-1 bg-amber-main/10 dark:bg-amber-gold/15 text-amber-main dark:text-amber-gold text-xs px-2 py-0.5 rounded-md"
          >
            {o.label}
            <X
              size={10}
              className="cursor-pointer"
              onClick={(e) => { e.stopPropagation(); toggle(String(o.value)) }}
            />
          </span>
        ))}
        <ChevronDown size={14} className={cn('ml-auto text-light-muted dark:text-dark-muted transition-transform', open && 'rotate-180')} />
      </div>

      {open && (
        <div className="card p-1 mt-1 shadow-lg z-20 max-h-48 overflow-y-auto">
          {options.map((opt) => {
            const selected = value.includes(String(opt.value))
            return (
              <div
                key={String(opt.value)}
                onClick={() => toggle(String(opt.value))}
                className={cn(
                  'flex items-center gap-2 px-3 py-2 rounded-lg text-sm cursor-pointer transition-colors',
                  selected
                    ? 'bg-amber-main/10 text-amber-main dark:bg-amber-gold/15 dark:text-amber-gold'
                    : 'text-light-text dark:text-dark-text hover:bg-black/5 dark:hover:bg-white/5',
                )}
              >
                <div className={cn('w-4 h-4 rounded border flex items-center justify-center flex-shrink-0', selected ? 'bg-amber-main dark:bg-amber-gold border-amber-main dark:border-amber-gold' : 'border-black/20 dark:border-white/20')}>
                  {selected && <span className="text-white dark:text-[#0E0E0E] text-[10px] font-bold">✓</span>}
                </div>
                {opt.label}
              </div>
            )
          })}
        </div>
      )}
      {error && <p className="text-xs text-danger-main dark:text-red-400">{error}</p>}
    </div>
  )
}

export default MultiSelect