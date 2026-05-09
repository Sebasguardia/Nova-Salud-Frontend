import { cn } from '@/utils/cn'

interface ButtonGroupProps {
  children:   React.ReactNode
  className?: string
}

const ButtonGroup = ({ children, className }: ButtonGroupProps) => (
  <div className={cn(
    'inline-flex items-center',
    '[&>button]:rounded-none',
    '[&>button:first-child]:rounded-l-lg',
    '[&>button:last-child]:rounded-r-lg',
    '[&>button:not(:first-child)]:-ml-px',
    className,
  )}>
    {children}
  </div>
)

export default ButtonGroup