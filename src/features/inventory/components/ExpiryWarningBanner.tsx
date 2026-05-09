import { AlertTriangle } from 'lucide-react'
import { useStockAlerts } from '../hooks/useStockAlerts'

const ExpiryWarningBanner = () => {
  const { alerts } = useStockAlerts()
  const expiring = alerts.filter((a) =>
    a.expiryStatus === 'expired' || a.expiryStatus === 'very_soon',
  )

  if (expiring.length === 0) return null

  return (
    <div className="flex items-center gap-3 px-4 py-2.5 rounded-xl bg-warning-light dark:bg-amber-900/20 border border-warning-main/20">
      <AlertTriangle size={14} className="text-warning-main dark:text-amber-300 flex-shrink-0" />
      <p className="text-xs text-warning-main dark:text-amber-300">
        <span className="font-medium">{expiring.length} producto{expiring.length > 1 ? 's' : ''} vencido{expiring.length > 1 ? 's' : ''} o por vencer:</span>{' '}
        {expiring.slice(0, 3).map((a) => a.commercialName).join(', ')}
        {expiring.length > 3 && ` y ${expiring.length - 3} más`}
      </p>
    </div>
  )
}

export default ExpiryWarningBanner