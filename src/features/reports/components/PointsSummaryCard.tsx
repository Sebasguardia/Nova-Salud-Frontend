import { Star, TrendingUp, Gift } from 'lucide-react'
import { formatNumber } from '@/utils/formatNumber'
import SkeletonCard from '@/components/feedback/SkeletonCard'
import type { PointsSummary } from '../types/reports.types'

interface Props {
  data:    PointsSummary | null
  loading: boolean
}

const PointsSummaryCard = ({ data, loading }: Props) => {
  if (loading) return <SkeletonCard lines={2} />

  if (!data) return null

  return (
    <div className="grid grid-cols-2 gap-4">
      {[
        {
          icon:  TrendingUp,
          label: 'Puntos otorgados',
          value: formatNumber(data.totalEarned),
          sub:   'En el período',
          color: 'text-success-main dark:text-green-400',
          bg:    'bg-success-light dark:bg-green-900/20',
        },
        {
          icon:  Gift,
          label: 'Puntos canjeados',
          value: formatNumber(data.totalUsed),
          sub:   'En el período',
          color: 'text-amber-main dark:text-amber-gold',
          bg:    'bg-amber-main/8 dark:bg-amber-gold/10',
        },
      ].map(({ icon: Icon, label, value, sub, color, bg }) => (
        <div key={label} className="card p-4 flex flex-col gap-3">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${bg}`}>
            <Icon size={17} className={color} />
          </div>
          <div>
            <p className="text-xs text-light-muted dark:text-dark-muted mb-0.5">{label}</p>
            <p className="text-2xl font-bold text-light-text dark:text-dark-text tabular-nums">
              {value}
            </p>
            <p className="text-[10px] text-light-muted dark:text-dark-muted mt-0.5">{sub}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default PointsSummaryCard