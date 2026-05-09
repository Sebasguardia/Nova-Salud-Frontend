import { cn } from '@/utils/cn'
import type { LucideIcon } from 'lucide-react'

type Variant = 'primary' | 'secondary' | 'ghost' | 'danger'
type Size    = 'sm' | 'md' | 'lg'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?:   Variant
  size?:      Size
  loading?:   boolean
  icon?:      LucideIcon
  iconRight?: LucideIcon
  fullWidth?: boolean
}

const variants: Record<Variant, string> = {
  primary:   `bg-light-nav text-light-bg hover:opacity-80
              dark:bg-amber-gold dark:text-[#0E0E0E] dark:hover:opacity-85`,
  secondary: `bg-transparent border border-black/15 text-light-text hover:bg-black/5
              dark:border-white/15 dark:text-white dark:hover:bg-white/5`,
  ghost:     `bg-transparent text-light-muted hover:bg-black/5 hover:text-light-text
              dark:text-dark-muted dark:hover:bg-white/5 dark:hover:text-white`,
  danger:    `bg-danger-main text-white hover:opacity-80
              dark:bg-red-900/40 dark:text-red-300 dark:hover:bg-red-900/60`,
}

const sizes: Record<Size, string> = {
  sm: 'h-8  px-3   text-xs  gap-1.5',
  md: 'h-9  px-4   text-sm  gap-2',
  lg: 'h-11 px-5   text-sm  gap-2',
}

const iconSizes: Record<Size, number> = { sm: 13, md: 14, lg: 16 }

const Button = ({
  variant = 'primary', size = 'md', loading, icon: Icon,
  iconRight: IconRight, fullWidth, className, children, disabled, ...rest
}: ButtonProps) => (
  <button
    {...rest}
    disabled={disabled || loading}
    className={cn(
      'inline-flex items-center justify-center font-medium rounded-lg',
      'transition-all duration-150 cursor-pointer',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      variants[variant],
      sizes[size],
      fullWidth && 'w-full',
      className,
    )}
  >
    {loading ? (
      <svg className="animate-spin" width={iconSizes[size]} height={iconSizes[size]} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
        <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
      </svg>
    ) : Icon ? (
      <Icon size={iconSizes[size]} />
    ) : null}
    {children && <span>{children}</span>}
    {!loading && IconRight && <IconRight size={iconSizes[size]} />}
  </button>
)

export default Button