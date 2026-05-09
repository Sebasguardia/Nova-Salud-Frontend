import { Star, TrendingUp, Gift } from 'lucide-react'
import Card        from '@/components/ui/Card'
import ProgressBar from '@/components/ui/ProgressBar'
import SkeletonCard from '@/components/feedback/SkeletonCard'
import { formatPoints, calcPointsValue } from '../utils/client.utils'
import { useClientPoints } from '../hooks/useClientPoints'

interface Props { clientId: string }

const LoyaltyPointsCard = ({ clientId }: Props) => {
  const { points, loading } = useClientPoints(clientId)

  if (loading) return <SkeletonCard lines={3} />

  if (!points) return null

  const progress = points.pointsAccumulated > 0
    ? Math.round((points.pointsBalance / Math.max(points.pointsAccumulated, 1)) * 100)
    : 0

  return (
    <Card>
      <div className="flex items-center gap-2 mb-4">
        <Star size={16} className="text-amber-main dark:text-amber-gold" />
        <p className="text-sm font-medium text-light-text dark:text-dark-text">
          Programa de fidelización
        </p>
      </div>

      <div className="grid grid-cols-3 gap-3 mb-4">
        {[
          { icon: Star,      label: 'Saldo',       value: formatPoints(points.pointsBalance),     sub: calcPointsValue(points.pointsBalance) },
          { icon: TrendingUp,label: 'Acumulados',  value: formatPoints(points.pointsAccumulated), sub: 'Histórico total' },
          { icon: Gift,      label: 'Usados',      value: formatPoints(points.pointsUsed),        sub: 'Histórico total' },
        ].map(({ icon: Icon, label, value, sub }) => (
          <div key={label} className="flex flex-col gap-1 p-3 rounded-xl bg-black/2 dark:bg-white/3">
            <Icon size={13} className="text-amber-main dark:text-amber-gold" />
            <p className="text-[10px] text-light-muted dark:text-dark-muted">{label}</p>
            <p className="text-sm font-semibold text-light-text dark:text-dark-text tabular-nums">
              {value}
            </p>
            <p className="text-[10px] text-light-muted dark:text-dark-muted">{sub}</p>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-1.5">
        <div className="flex justify-between text-xs">
          <span className="text-light-muted dark:text-dark-muted">Saldo disponible</span>
          <span className="text-light-muted dark:text-dark-muted">{progress}%</span>
        </div>
        <ProgressBar
          value={points.pointsBalance}
          max={Math.max(points.pointsAccumulated, 1)}
          variant="default"
        />
      </div>
    </Card>
  )
}

export default LoyaltyPointsCard