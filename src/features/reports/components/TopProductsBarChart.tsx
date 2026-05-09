import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Cell,
} from 'recharts'
import { useChartColors } from '../hooks/useChartData'
import SkeletonCard from '@/components/feedback/SkeletonCard'
import EmptyState   from '@/components/feedback/EmptyState'
import { Package }  from 'lucide-react'
import { formatAmount } from '@/utils/formatCurrency'
import type { TopProduct } from '../types/reports.types'

interface Props {
  data:    TopProduct[]
  loading: boolean
}

const TopProductsBarChart = ({ data, loading }: Props) => {
  const colors = useChartColors()

  if (loading) return <SkeletonCard lines={4} className="h-[260px]" />

  if (!data.length) return (
    <EmptyState icon={Package} title="Sin datos" description="No hay productos vendidos en el período" />
  )

  const chartData = data.slice(0, 8).map((p) => ({
    name:    p.name.length > 16 ? p.name.slice(0, 16) + '…' : p.name,
    qty:     p.totalQty,
    revenue: p.totalRevenue,
  }))

  return (
    <div className="h-[260px]">
      <ResponsiveContainer width="100%" height="100%">
        <BarChart data={chartData} layout="vertical" margin={{ top: 0, right: 60, left: 0, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} horizontal={false} />
          <XAxis type="number" tick={{ fontSize: 10, fill: colors.text }} axisLine={false} tickLine={false} />
          <YAxis dataKey="name" type="category" tick={{ fontSize: 10, fill: colors.text }} axisLine={false} tickLine={false} width={110} />
          <Tooltip
            contentStyle={{
              backgroundColor: colors.tooltip.bg,
              border:          `0.5px solid ${colors.tooltip.border}`,
              borderRadius:    '10px',
              fontSize:        '12px',
              color:           colors.tooltip.color,
            }}
            formatter={(v: number, name: string) => [
              name === 'qty' ? `${v} unidades` : formatAmount(v),
              name === 'qty' ? 'Cantidad' : 'Ingresos',
            ]}
          />
          <Bar dataKey="qty" radius={[0, 4, 4, 0]} maxBarSize={20}>
            {chartData.map((_, i) => (
              <Cell key={i} fill={colors.revenue} fillOpacity={1 - i * 0.08} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  )
}

export default TopProductsBarChart