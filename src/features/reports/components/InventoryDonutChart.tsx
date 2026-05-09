import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { useChartColors } from '../hooks/useChartData'
import SkeletonCard from '@/components/feedback/SkeletonCard'
import type { InventoryStatus } from '../types/reports.types'

interface Props {
  data:    InventoryStatus | null
  loading: boolean
}

const InventoryDonutChart = ({ data, loading }: Props) => {
  const colors = useChartColors()

  if (loading) return <SkeletonCard lines={3} className="h-[220px]" />
  if (!data)   return null

  const chartData = [
    { name: 'Normal',  value: data.normal,   color: colors.normal },
    { name: 'Medio',   value: data.medium,   color: colors.medium },
    { name: 'Bajo',    value: data.low,      color: colors.low },
    { name: 'Crítico', value: data.critical, color: colors.critical },
  ].filter((d) => d.value > 0)

  return (
    <div className="flex flex-col gap-3">
      <div className="h-[200px]">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={55}
              outerRadius={85}
              paddingAngle={3}
              dataKey="value"
            >
              {chartData.map((entry, i) => (
                <Cell key={i} fill={entry.color} />
              ))}
            </Pie>
            <Tooltip
              contentStyle={{
                backgroundColor: colors.tooltip.bg,
                border:          `0.5px solid ${colors.tooltip.border}`,
                borderRadius:    '10px',
                fontSize:        '12px',
                color:           colors.tooltip.color,
              }}
              formatter={(v: number, name: string) => [`${v} productos`, name]}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>

      {/* Leyenda */}
      <div className="grid grid-cols-2 gap-2">
        {chartData.map((item) => (
          <div key={item.name} className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
            <span className="text-xs text-light-muted dark:text-dark-muted">{item.name}</span>
            <span className="text-xs font-medium text-light-text dark:text-dark-text ml-auto">
              {item.value}
            </span>
          </div>
        ))}
      </div>

      <div className="text-center">
        <p className="text-xs text-light-muted dark:text-dark-muted">Total en inventario</p>
        <p className="text-lg font-bold text-light-text dark:text-dark-text">{data.total}</p>
      </div>
    </div>
  )
}

export default InventoryDonutChart