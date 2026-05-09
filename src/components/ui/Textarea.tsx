import { forwardRef } from 'react'
import { cn } from '@/utils/cn'

interface TextareaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string
  error?: string
  hint?:  string
}

const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ label, error, hint, className, ...rest }, ref) => (
    <div className="w-full flex flex-col gap-1">
      {label && (
        <label className="text-xs font-medium text-light-text dark:text-dark-text">
          {label}
        </label>
      )}
      <textarea
        ref={ref}
        className={cn(
          'input-base w-full text-sm px-3 py-2 resize-none min-h-[80px]',
          error && 'border-danger-main',
          className,
        )}
        {...rest}
      />
      {error && <p className="text-xs text-danger-main dark:text-red-400">{error}</p>}
      {!error && hint && <p className="text-xs text-light-muted dark:text-dark-muted">{hint}</p>}
    </div>
  ),
)

Textarea.displayName = 'Textarea'
export default Textarea