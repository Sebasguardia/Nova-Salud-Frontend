interface LegendItem { color: string; label: string }

interface Props { items: LegendItem[] }

const ChartLegend = ({ items }: Props) => (
  <div className="flex items-center gap-4 flex-wrap">
    {items.map(({ color, label }) => (
      <div key={label} className="flex items-center gap-1.5">
        <div className="w-3 h-0.5 rounded-full" style={{ backgroundColor: color }} />
        <span className="text-xs text-light-muted dark:text-dark-muted">{label}</span>
      </div>
    ))}
  </div>
)

export default ChartLegend