import { cn } from '@/utils/cn'

interface TableProps {
  children:   React.ReactNode
  className?: string
}

const Table = ({ children, className }: TableProps) => (
  <div className={cn('w-full overflow-x-auto', className)}>
    <table className="w-full border-collapse text-sm">
      {children}
    </table>
  </div>
)

export default Table