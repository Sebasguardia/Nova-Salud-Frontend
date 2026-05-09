import { cn } from '@/utils/cn'

interface CheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?:     string
  description?: string
}

const Checkbox = ({ label, description, className, ...rest }: CheckboxProps) => (
  <label className="flex items-start gap-2.5 cursor-pointer group">
    <input
      type="checkbox"
      className={cn(
        'mt-0.5 w-4 h-4 rounded border border-black/20 dark:border-white/20',
        'accent-amber-main dark:accent-amber-gold cursor-pointer flex-shrink-0',
        className,
      )}
      {...rest}
    />
    {(label || description) && (
      <div className="flex flex-col">
        {label && (
          <span className="text-sm text-light-text dark:text-dark-text group-hover:text-amber-main dark:group-hover:text-amber-gold transition-colors">
            {label}
          </span>
        )}
        {description && (
          <span className="text-xs text-light-muted dark:text-dark-muted">
            {description}
          </span>
        )}
      </div>
    )}
  </label>
)

export default Checkbox