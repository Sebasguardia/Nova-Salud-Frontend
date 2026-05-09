import { cn } from '@/utils/cn'

interface BentoCellProps {
  children:   React.ReactNode
  className?: string
  span?:      string
}

const BentoCell = ({ children, className, span }: BentoCellProps) => (
  <div
    className={cn(
      'bento-cell card p-5',
      span,
      className,
    )}
  >
    {children}
  </div>
)

export default BentoCell