import { cn } from '@/utils/cn'
import type { LucideIcon } from 'lucide-react'

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  icon:       LucideIcon
  size?:      'sm' | 'md' | 'lg'
  variant?:   'ghost' | 'secondary'
  tooltip?:   string
}

const sizes = { sm: 'w-7 h-7', md: 'w-9 h-9', lg: 'w-10 h-10' }
const iconSizes = { sm: 13, md: 15, lg: 17 }

const IconButton = ({ icon: Icon, size = 'md', variant = 'ghost', tooltip, className, ...rest }: IconButtonProps) => (
  <button
    title={tooltip}
    className={cn(
      'inline-flex items-center justify-center rounded-lg transition-all duration-150',
      'text-light-muted hover:text-light-text dark:text-dark-muted dark:hover:text-white',
      variant === 'ghost'     && 'hover:bg-black/5 dark:hover:bg-white/8',
      variant === 'secondary' && 'bg-black/5 dark:bg-white/8 border border-black/8 dark:border-white/8',
      sizes[size],
      className,
    )}
    {...rest}
  >
    <Icon size={iconSizes[size]} />
  </button>
)

export default IconButton