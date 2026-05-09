import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { useChartColors } from '../hooks/useChartData'
import SkeletonCard from '@/components/feedback/SkeletonCard'
import EmptyState   from '@/components/feedback/EmptyState'
import { TrendingUp } from 'lucide-react'
import type { SalesReportData } from '../types/reports.types'

interface Props {
  data:    SalesReportData | null
  loading: boolean
}

const SalesAreaChart = ({ data, loading }: Props) => {
  const colors = useChartColors()

  if (loading) return <SkeletonCard lines={5} className="h-[300px]" />

  if (!data?.chartData?.length) return (
    <EmptyState icon={TrendingUp} title="Sin datos" description="No hay ventas en el período seleccionado" />
  )

  const formatted = data.chartData.map((d) => ({
    ...d,
    label: new Date(d.label).toLocaleDateString('es-PE', { day: '2-digit', month: 'short' }),
  }))

  return (
    <div className="h-[280px]">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={formatted} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
          <defs>
            <linearGradient id="gradRevenue" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={colors.revenue} stopOpacity={0.25} />
              <stop offset="95%" stopColor={colors.revenue} stopOpacity={0} />
            </linearGradient>
            <linearGradient id="gradSales" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%"  stopColor={colors.sales} stopOpacity={0.2} />
              <stop offset="95%" stopColor={colors.sales} stopOpacity={0} />
            </linearGradient>
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke={colors.grid} vertical={false} />
          <XAxis dataKey="label" tick={{ fontSize: 10, fill: colors.text }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fontSize: 10, fill: colors.text }} axisLine={false} tickLine={false} />
          <Tooltip
            contentStyle={{
              backgroundColor: colors.tooltip.bg,
              border:          `0.5px solid ${colors.tooltip.border}`,
              borderRadius:    '10px',
              fontSize:        '12px',
              color:           colors.tooltip.color,
            }}
            formatter={(v: number, name: string) => [
              name === 'revenue' ? `S/. ${v.toFixed(2)}` : v,
              name === 'revenue' ? 'Ingresos' : 'Ventas',
            ]}
          />
          <Area type="monotone" dataKey="revenue" stroke={colors.revenue} strokeWidth={2} fill="url(#gradRevenue)" dot={{ r: 3, fill: colors.revenue, strokeWidth: 0 }} />
          <Area type="monotone" dataKey="sales"   stroke={colors.sales}   strokeWidth={2} fill="url(#gradSales)"   dot={{ r: 3, fill: colors.sales,   strokeWidth: 0 }} />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  )
}

export default SalesAreaChart