import {
  AreaChart, Area, XAxis, YAxis, CartesianGrid,
  Tooltip, ResponsiveContainer,
} from 'recharts'
import { useTheme } from '@/hooks/useTheme'
import { CHART_COLORS, DARK_CHART_COLORS } from '../constants/dashboard.constants'
import SkeletonCard from '@/components/feedback/SkeletonCard'
import type { RevenueChartPoint } from '../types/dashboard.types'

interface Props {
  data:    RevenueChartPoint[]
  loading: boolean
}

const RevenueChart = ({ data, loading }: Props) => {
  const { isDark } = useTheme()
  const colors     = isDark ? DARK_CHART_COLORS : CHART_COLORS

  if (loading) return <SkeletonCard lines={4} className="h-full" />

  const formatted = data.map((d) => ({
    ...d,
    label: new Date(d.label).toLocaleDateString('es-PE', { weekday: 'short', day: 'numeric' }),
  }))

  return (
    <div className="h-full flex flex-col gap-3">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-light-text dark:text-dark-text">
          Ingresos últimos 7 días
        </p>
        <span className="text-xs text-light-muted dark:text-dark-muted">S/.</span>
      </div>
      <div className="flex-1 min-h-0">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={formatted} margin={{ top: 4, right: 4, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%"  stopColor={colors.revenue} stopOpacity={0.25} />
                <stop offset="95%" stopColor={colors.revenue} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={isDark ? 'rgba(255,255,255,0.05)' : 'rgba(0,0,0,0.05)'}
              vertical={false}
            />
            <XAxis
              dataKey="label"
              tick={{ fontSize: 10, fill: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 10, fill: isDark ? 'rgba(255,255,255,0.4)' : 'rgba(0,0,0,0.4)' }}
              axisLine={false}
              tickLine={false}
            />
            <Tooltip
              contentStyle={{
                backgroundColor: isDark ? '#1a1a1a' : '#fff',
                border:          `0.5px solid ${isDark ? 'rgba(255,255,255,0.1)' : 'rgba(0,0,0,0.08)'}`,
                borderRadius:    '10px',
                fontSize:        '12px',
                color:           isDark ? '#fff' : '#2C2C2A',
              }}
              formatter={(v: number | string | undefined | readonly (number | string)[]) => [`S/. ${Number(v ?? 0).toFixed(2)}`, 'Ingresos']}
            />
            <Area
              type="monotone"
              dataKey="revenue"
              stroke={colors.revenue}
              strokeWidth={2}
              fill="url(#revGrad)"
              dot={{ r: 3, fill: colors.revenue, strokeWidth: 0 }}
              activeDot={{ r: 5, fill: colors.revenue, strokeWidth: 0 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default RevenueChart