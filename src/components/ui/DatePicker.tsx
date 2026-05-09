import { forwardRef } from 'react'
import { Calendar } from 'lucide-react'
import { cn } from '@/utils/cn'

interface DatePickerProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
  hint?:  string
}

const DatePicker = forwardRef<HTMLInputElement, DatePickerProps>(
  ({ label, error, hint, className, ...rest }, ref) => (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-xs font-medium text-light-text dark:text-dark-text">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        <Calendar
          size={15}
          className="absolute left-3 text-light-muted dark:text-dark-muted pointer-events-none"
        />
        <input
          ref={ref}
          type="date"
          className={cn(
            'input-base w-full h-9 text-sm pl-9 pr-3',
            '[color-scheme:light] dark:[color-scheme:dark]',
            error && 'border-danger-main',
            className,
          )}
          {...rest}
        />
      </div>
      {error && <p className="text-xs text-danger-main dark:text-red-400">{error}</p>}
      {!error && hint && <p className="text-xs text-light-muted dark:text-dark-muted">{hint}</p>}
    </div>
  ),
)

DatePicker.displayName = 'DatePicker'
export default DatePicker