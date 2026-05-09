import { forwardRef } from 'react'
import { ScanLine } from 'lucide-react'
import { cn } from '@/utils/cn'

interface BarcodeInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string
  error?: string
}

const BarcodeInput = forwardRef<HTMLInputElement, BarcodeInputProps>(
  ({ label, error, className, ...rest }, ref) => (
    <div className="flex flex-col gap-1">
      {label && (
        <label className="text-xs font-medium text-light-text dark:text-dark-text">{label}</label>
      )}
      <div className="relative flex items-center">
        <ScanLine size={15} className="absolute left-3 text-light-muted dark:text-dark-muted pointer-events-none" />
        <input
          ref={ref}
          type="text"
          className={cn(
            'input-base w-full h-9 text-sm pl-9 pr-3 font-mono',
            error && 'border-danger-main',
            className,
          )}
          {...rest}
        />
      </div>
      {error && <p className="text-xs text-danger-main">{error}</p>}
    </div>
  ),
)

BarcodeInput.displayName = 'BarcodeInput'
export default BarcodeInput