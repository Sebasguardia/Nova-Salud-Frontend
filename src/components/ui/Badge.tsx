import { cn } from '@/utils/cn'

type BadgeVariant = 'success' | 'warning' | 'danger' | 'info' | 'neutral'
type BadgeSize    = 'sm' | 'md'

interface BadgeProps {
  variant?:  BadgeVariant
  size?:     BadgeSize
  children:  React.ReactNode
  className?: string
  pulse?:    boolean
}

const variants: Record<BadgeVariant, string> = {
  success: 'bg-success-light text-success-main dark:bg-green-900/30 dark:text-green-300',
  warning: 'bg-warning-light text-warning-main dark:bg-amber-900/30 dark:text-amber-300',
  danger:  'bg-danger-light  text-danger-main  dark:bg-red-900/30   dark:text-red-300',
  info:    'bg-blue-50       text-blue-700     dark:bg-blue-900/30  dark:text-blue-300',
  neutral: 'bg-gray-100      text-gray-600     dark:bg-white/10     dark:text-white/60',
}

const sizes: Record<BadgeSize, string> = {
  sm: 'text-[10px] px-2 py-0.5',
  md: 'text-xs     px-2.5 py-1',
}

const Badge = ({ variant = 'neutral', size = 'md', children, className, pulse }: BadgeProps) => (
  <span className={cn(
    'inline-flex items-center font-medium rounded-full',
    variants[variant],
    sizes[size],
    pulse && 'animate-pulse-slow',
    className,
  )}>
    {children}
  </span>
)

export default Badge