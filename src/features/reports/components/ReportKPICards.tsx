import { TrendingUp, ShoppingCart, Receipt, Tag } from 'lucide-react'
import { formatAmount } from '@/utils/formatCurrency'
import { formatNumber } from '@/utils/formatNumber'
import KPICounter from '@/features/dashboard/components/KPICounter'
import SkeletonCard from '@/components/feedback/SkeletonCard'
import type { SalesReportData } from '../types/reports.types'

interface Props {
  data:    SalesReportData | null
  loading: boolean
}

const ReportKPICards = ({ data, loading }: Props) => {
  if (loading) return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {[1, 2, 3, 4].map((i) => <SkeletonCard key={i} lines={2} />)}
    </div>
  )

  const items = [
    {
      icon:  TrendingUp,
      label: 'Ingresos totales',
      value: <KPICounter value={data?.totalRevenue ?? 0} prefix="S/. " decimals={2} className="text-2xl font-bold text-light-text dark:text-dark-text" />,
      color: 'text-amber-main dark:text-amber-gold',
      bg:    'bg-amber-main/8 dark:bg-amber-gold/10',
    },
    {
      icon:  ShoppingCart,
      label: 'Ventas',
      value: <KPICounter value={data?.totalSales ?? 0} className="text-2xl font-bold text-light-text dark:text-dark-text" />,
      color: 'text-success-main dark:text-green-400',
      bg:    'bg-success-light dark:bg-green-900/20',
    },
    {
      icon:  Receipt,
      label: 'Ticket promedio',
      value: <KPICounter value={data?.averageTicket ?? 0} prefix="S/. " decimals={2} className="text-2xl font-bold text-light-text dark:text-dark-text" />,
      color: 'text-blue-600 dark:text-blue-300',
      bg:    'bg-blue-50 dark:bg-blue-900/20',
    },
    {
      icon:  Tag,
      label: 'Total descuentos',
      value: <KPICounter value={data?.totalDiscounts ?? 0} prefix="S/. " decimals={2} className="text-2xl font-bold text-light-text dark:text-dark-text" />,
      color: 'text-warning-main dark:text-amber-300',
      bg:    'bg-warning-light dark:bg-amber-900/20',
    },
  ]

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
      {items.map(({ icon: Icon, label, value, color, bg }) => (
        <div key={label} className="card p-4 flex flex-col gap-3">
          <div className={`w-9 h-9 rounded-xl flex items-center justify-center ${bg}`}>
            <Icon size={17} className={color} />
          </div>
          <div>
            <p className="text-xs text-light-muted dark:text-dark-muted mb-0.5">{label}</p>
            {value}
          </div>
        </div>
      ))}
    </div>
  )
}

export default ReportKPICards