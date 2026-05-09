import { cn } from '@/utils/cn'

interface CardProps {
  children:   React.ReactNode
  className?: string
  padding?:   'none' | 'sm' | 'md' | 'lg'
  hover?:     boolean
  onClick?:   () => void
}

const paddings = { none: '', sm: 'p-3', md: 'p-4', lg: 'p-6' }

const Card = ({ children, className, padding = 'md', hover, onClick }: CardProps) => (
  <div
    onClick={onClick}
    className={cn(
      'card',
      paddings[padding],
      hover && 'hover:border-amber-main/30 dark:hover:border-amber-gold/30 transition-colors duration-200',
      onClick && 'cursor-pointer',
      className,
    )}
  >
    {children}
  </div>
)

export default Card