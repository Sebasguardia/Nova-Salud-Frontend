import { cn } from '@/utils/cn'
import { STOCK_STATUS_CONFIG } from '../constants/inventory.constants'
import type { StockStatus } from '../types/inventory.types'

interface Props {
  status:  StockStatus
  stock?:  number
  pulse?:  boolean
}

const StockBadge = ({ status, stock, pulse }: Props) => {
  const cfg = STOCK_STATUS_CONFIG[status]
  return (
    <span className={cn(
      'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium',
      cfg.color,
      pulse && status === 'critical' && 'animate-pulse-slow',
    )}>
      <span className="w-1.5 h-1.5 rounded-full bg-current opacity-70" />
      {cfg.label}
      {stock !== undefined && ` (${stock})`}
    </span>
  )
}

export default StockBadge