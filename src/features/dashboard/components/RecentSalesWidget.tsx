import { useEffect, useState } from 'react'
import { Receipt } from 'lucide-react'
import { isAxiosError } from 'axios'
import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import { formatAmount } from '@/utils/formatCurrency'
import { formatRelative } from '@/utils/formatDate'
import { cn } from '@/utils/cn'
import SkeletonTable from '@/components/feedback/SkeletonTable'
import EmptyState    from '@/components/feedback/EmptyState'

interface RecentSale {
  id:         string
  saleNumber: string
  total:      number | string
  createdAt:  string
  user: { firstName: string; lastName: string }
  client?: { name: string } | null
  items: { quantity: number }[]
}

const RecentSalesWidget = () => {
  const [sales,   setSales]   = useState<RecentSale[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await apiClient.get(`${ENDPOINTS.SALES.BASE}?limit=5`)
        setSales(res.data.data ?? [])
      } catch {
        setSales([])
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  return (
    <div className="flex flex-col gap-3 h-full">
      <p className="text-sm font-medium text-light-text dark:text-dark-text">
        Ventas recientes
      </p>

      {loading ? (
        <SkeletonTable rows={4} cols={4} />
      ) : sales.length === 0 ? (
        <EmptyState
          icon={Receipt}
          title="Sin ventas"
          description="No hay ventas registradas aún"
          className="py-6"
        />
      ) : (
        <div className="flex flex-col divide-y divide-black/5 dark:divide-white/5">
          {sales.map((sale) => {
            const itemCount = sale.items.reduce((s, i) => s + i.quantity, 0)
            return (
              <div
                key={sale.id}
                className="flex items-center gap-3 py-2.5 first:pt-0 last:pb-0"
              >
                {/* Icon */}
                <div className="w-8 h-8 rounded-lg bg-amber-main/10 dark:bg-amber-gold/10 flex items-center justify-center flex-shrink-0">
                  <Receipt size={14} className="text-amber-main dark:text-amber-gold" />
                </div>

                {/* Info */}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium font-mono text-light-text dark:text-dark-text">
                      {sale.saleNumber}
                    </span>
                    {sale.client && (
                      <span className="text-[10px] text-light-muted dark:text-dark-muted truncate">
                        · {sale.client.name}
                      </span>
                    )}
                  </div>
                  <p className="text-[10px] text-light-muted dark:text-dark-muted">
                    {itemCount} ítem{itemCount !== 1 ? 's' : ''} · {sale.user.firstName} · {formatRelative(sale.createdAt)}
                  </p>
                </div>

                {/* Total */}
                <span className="text-sm font-medium text-amber-main dark:text-amber-gold flex-shrink-0 tabular-nums">
                  {formatAmount(Number(sale.total))}
                </span>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default RecentSalesWidget