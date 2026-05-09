import { TrendingUp, ShoppingCart, Receipt } from 'lucide-react'
import { useTheme } from '@/hooks/useTheme'
import KPICounter from './KPICounter'
import SkeletonCard from '@/components/feedback/SkeletonCard'
import type { DashboardStats } from '../types/dashboard.types'

interface Props {
  stats:   DashboardStats | null
  loading: boolean
}

const SalesStatsCard = ({ stats, loading }: Props) => {
  const { isDark } = useTheme()

  if (loading) return <SkeletonCard lines={2} className="h-full" />

  const items = [
    {
      icon:  TrendingUp,
      label: 'Ingresos hoy',
      value: <KPICounter value={stats?.todayRevenue ?? 0} prefix="S/. " decimals={2} className="text-2xl font-semibold text-light-text dark:text-dark-text" />,
      sub:   'Total del día',
      color: isDark ? 'text-amber-gold' : 'text-amber-main',
      bg:    isDark ? 'bg-amber-gold/10' : 'bg-amber-main/8',
    },
    {
      icon:  ShoppingCart,
      label: 'Transacciones',
      value: <KPICounter value={stats?.todaySales ?? 0} className="text-2xl font-semibold text-light-text dark:text-dark-text" />,
      sub:   'Ventas realizadas',
      color: isDark ? 'text-green-400' : 'text-success-main',
      bg:    isDark ? 'bg-green-400/10' : 'bg-success-light',
    },
    {
      icon:  Receipt,
      label: 'Ticket promedio',
      value: <KPICounter value={stats?.averageTicket ?? 0} prefix="S/. " decimals={2} className="text-2xl font-semibold text-light-text dark:text-dark-text" />,
      sub:   'Por transacción',
      color: isDark ? 'text-blue-300' : 'text-blue-600',
      bg:    isDark ? 'bg-blue-400/10' : 'bg-blue-50',
    },
  ]

  return (
    <div className="flex flex-col gap-3 h-full">
      {items.map(({ icon: Icon, label, value, sub, color, bg }) => (
        <div key={label} className="flex items-center gap-3 p-3 rounded-xl bg-black/2 dark:bg-white/3">
          <div className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 ${bg}`}>
            <Icon size={18} className={color} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs text-light-muted dark:text-dark-muted">{label}</p>
            {value}
            <p className="text-[10px] text-light-muted dark:text-dark-muted mt-0.5">{sub}</p>
          </div>
        </div>
      ))}
    </div>
  )
}

export default SalesStatsCard