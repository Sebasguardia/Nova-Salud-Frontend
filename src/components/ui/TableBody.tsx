import { cn } from '@/utils/cn'

interface TableBodyProps {
  children:   React.ReactNode
  className?: string
}

const TableBody = ({ children, className }: TableBodyProps) => (
  <tbody className={cn(
    '[&>tr]:border-b [&>tr]:border-black/5 dark:[&>tr]:border-white/5',
    '[&>tr:last-child]:border-0',
    '[&>tr]:transition-colors',
    '[&>tr:hover]:bg-black/2 dark:[&>tr:hover]:bg-white/2',
    className,
  )}>
    {children}
  </tbody>
)

export default TableBody