import { cn } from '@/utils/cn'
import type { LucideIcon } from 'lucide-react'

interface DropdownItemProps {
  label:      string
  icon?:      LucideIcon
  onClick?:   () => void
  danger?:    boolean
  disabled?:  boolean
  className?: string
}

const DropdownItem = ({ label, icon: Icon, onClick, danger, disabled, className }: DropdownItemProps) => (
  <button
    onClick={onClick}
    disabled={disabled}
    className={cn(
      'w-full flex items-center gap-2.5 px-3 py-2 text-sm rounded-lg transition-colors text-left',
      'disabled:opacity-40 disabled:cursor-not-allowed',
      danger
        ? 'text-danger-main dark:text-red-400 hover:bg-danger-light dark:hover:bg-red-900/20'
        : 'text-light-text dark:text-dark-text hover:bg-black/5 dark:hover:bg-white/5',
      className,
    )}
  >
    {Icon && <Icon size={14} className="flex-shrink-0" />}
    {label}
  </button>
)

export default DropdownItem