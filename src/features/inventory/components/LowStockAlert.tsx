import { Package } from 'lucide-react'
import { useStockAlerts } from '../hooks/useStockAlerts'

const LowStockAlert = () => {
  const { alerts } = useStockAlerts()
  const critical = alerts.filter((a) => a.stockStatus === 'critical' || a.stockStatus === 'low')

  if (critical.length === 0) return null

  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-danger-light dark:bg-red-900/20 border border-danger-main/20">
      <Package size={14} className="text-danger-main dark:text-red-400 flex-shrink-0" />
      <p className="text-xs text-danger-main dark:text-red-400">
        <span className="font-medium">{critical.length} producto{critical.length > 1 ? 's' : ''} con stock bajo o sin stock</span>
      </p>
    </div>
  )
}

export default LowStockAlert