import { motion } from 'motion/react'
import { Package } from 'lucide-react'
import { cn } from '@/utils/cn'
import { alertPulse } from '@/constants/motion'
import SkeletonCard from '@/components/feedback/SkeletonCard'
import EmptyState   from '@/components/feedback/EmptyState'
import type { StockAlert } from '../types/dashboard.types'

interface Props {
  alerts:  StockAlert[]
  loading: boolean
}

const statusConfig = {
  critical: { label: 'Crítico',  cls: 'text-danger-main dark:text-red-400',   dot: 'bg-danger-main',  bg: 'bg-danger-light dark:bg-red-900/20' },
  low:      { label: 'Bajo',     cls: 'text-warning-main dark:text-amber-300', dot: 'bg-warning-main', bg: 'bg-warning-light dark:bg-amber-900/20' },
  medium:   { label: 'Medio',    cls: 'text-amber-main dark:text-amber-400',   dot: 'bg-amber-main',   bg: 'bg-amber-main/8 dark:bg-amber-900/20' },
  normal:   { label: 'Normal',   cls: 'text-success-main dark:text-green-400', dot: 'bg-success-main', bg: 'bg-success-light dark:bg-green-900/20' },
} as const

const StockAlertsWidget = ({ alerts, loading }: Props) => {
  if (loading) return <SkeletonCard lines={3} className="h-full" />

  const topAlerts = alerts.slice(0, 5)

  return (
    <div className="flex flex-col gap-3 h-full">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-light-text dark:text-dark-text">
          Alertas de stock
        </p>
        {alerts.length > 0 && (
          <span className="text-xs text-danger-main dark:text-red-400 font-medium">
            {alerts.length} total
          </span>
        )}
      </div>

      {topAlerts.length === 0 ? (
        <EmptyState
          icon={Package}
          title="Sin alertas"
          description="Todos los productos tienen stock saludable"
          className="py-6"
        />
      ) : (
        <div className="flex flex-col gap-2">
          {topAlerts.map((alert) => {
            const cfg       = statusConfig[alert.stockStatus] ?? statusConfig.normal
            const isCritical = alert.stockStatus === 'critical'

            return (
              <motion.div
                key={alert.productId}
                className={cn('flex items-center gap-3 p-2.5 rounded-xl', cfg.bg)}
                {...(isCritical ? alertPulse : {})}
              >
                <div className={cn('w-2 h-2 rounded-full flex-shrink-0', cfg.dot, isCritical && 'animate-pulse-slow')} />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-medium text-light-text dark:text-dark-text truncate">
                    {alert.commercialName}
                  </p>
                  <p className="text-[10px] text-light-muted dark:text-dark-muted">
                    Stock: {alert.currentStock} / mín: {alert.minimumStock}
                  </p>
                </div>
                <span className={cn('text-[10px] font-medium flex-shrink-0', cfg.cls)}>
                  {cfg.label}
                </span>
              </motion.div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default StockAlertsWidget