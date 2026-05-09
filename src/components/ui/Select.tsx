import { forwardRef } from 'react'
import { cn } from '@/utils/cn'
import type { SelectOption } from '@/types/common.types'

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?:    string
  error?:    string
  hint?:     string
  options:   SelectOption[]
  placeholder?: string
}

const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, error, hint, options, placeholder, className, ...rest }, ref) => (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label className="text-xs font-medium text-light-text dark:text-dark-text">
          {label}
        </label>
      )}
      <select
        ref={ref}
        className={cn(
          'input-base w-full h-9 text-sm px-3 cursor-pointer',
          error && 'border-danger-main',
          className,
        )}
        {...rest}
      >
        {placeholder && <option value="">{placeholder}</option>}
        {options.map((o) => (
          <option key={String(o.value)} value={String(o.value)}>
            {o.label}
          </option>
        ))}
      </select>
      {error && <p className="text-xs text-danger-main dark:text-red-400">{error}</p>}
      {!error && hint && <p className="text-xs text-light-muted dark:text-dark-muted">{hint}</p>}
    </div>
  ),
)

Select.displayName = 'Select'
export default Select