import { forwardRef } from 'react'
import { cn } from '@/utils/cn'
import type { LucideIcon } from 'lucide-react'

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?:     string
  error?:     string
  hint?:      string
  icon?:      LucideIcon
  iconRight?: LucideIcon
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, hint, icon: Icon, iconRight: IconRight, className, ...rest }, ref) => (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label className="text-xs font-medium text-light-text dark:text-dark-text">
          {label}
        </label>
      )}
      <div className="relative flex items-center">
        {Icon && (
          <Icon
            size={15}
            className="absolute left-3 text-light-muted dark:text-dark-muted pointer-events-none"
          />
        )}
        <input
          ref={ref}
          className={cn(
            'input-base w-full h-9 text-sm px-3',
            Icon      && 'pl-9',
            IconRight && 'pr-9',
            error     && 'border-danger-main focus:border-danger-main focus:shadow-none',
            className,
          )}
          {...rest}
        />
        {IconRight && (
          <IconRight
            size={15}
            className="absolute right-3 text-light-muted dark:text-dark-muted pointer-events-none"
          />
        )}
      </div>
      {error && <p className="text-xs text-danger-main dark:text-red-400">{error}</p>}
      {!error && hint && <p className="text-xs text-light-muted dark:text-dark-muted">{hint}</p>}
    </div>
  ),
)

Input.displayName = 'Input'
export default Input