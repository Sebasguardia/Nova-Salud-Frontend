import { ShoppingBag }  from 'lucide-react'
import { formatAmount } from '@/utils/formatCurrency'
import { formatDateTime } from '@/utils/formatDate'
import type { ClientHistory } from '../types/clients.types'

interface Props { purchase: ClientHistory }

const PurchaseTimelineItem = ({ purchase }: Props) => (
  <div className="flex gap-3">
    {/* Timeline dot */}
    <div className="flex flex-col items-center">
      <div className="w-8 h-8 rounded-full bg-amber-main/10 dark:bg-amber-gold/10 flex items-center justify-center flex-shrink-0">
        <ShoppingBag size={13} className="text-amber-main dark:text-amber-gold" />
      </div>
      <div className="w-px flex-1 bg-black/8 dark:bg-white/8 mt-1 mb-0" />
    </div>

    {/* Content */}
    <div className="flex-1 pb-5 min-w-0">
      <div className="flex items-center justify-between gap-2 mb-1">
        <span className="text-xs font-mono font-medium text-light-text dark:text-dark-text">
          {purchase.saleNumber}
        </span>
        <span className="text-lg font-bold text-amber-main dark:text-amber-gold tabular-nums">
          {formatAmount(Number(purchase.total))}
        </span>
      </div>
      <p className="text-[10px] text-light-muted dark:text-dark-muted mb-2">
        {formatDateTime(purchase.createdAt)}
      </p>

      {/* Items */}
      <div className="flex flex-col gap-1">
        {purchase.items.map((item, i) => (
          <div key={i} className="flex items-center justify-between text-xs">
            <span className="text-light-text dark:text-dark-text truncate max-w-[60%]">
              {item.productName}
            </span>
            <span className="text-light-muted dark:text-dark-muted flex-shrink-0">
              ×{item.quantity} · {formatAmount(Number(item.subtotal))}
            </span>
          </div>
        ))}
      </div>

      {purchase.pointsEarned > 0 && (
        <p className="text-[10px] text-amber-main dark:text-amber-gold mt-2">
          ⭐ +{purchase.pointsEarned} puntos ganados
        </p>
      )}
    </div>
  </div>
)

export default PurchaseTimelineItem