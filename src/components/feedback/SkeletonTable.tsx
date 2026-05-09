import { cn } from '@/utils/cn'

interface SkeletonTableProps {
  rows?:    number
  cols?:    number
  className?: string
}

const SkeletonTable = ({ rows = 5, cols = 5, className }: SkeletonTableProps) => (
  <div className={cn('w-full overflow-hidden', className)}>
    {/* Header */}
    <div className="flex gap-4 px-4 py-3 border-b border-black/8 dark:border-white/8">
      {Array.from({ length: cols }).map((_, i) => (
        <div key={i} className="flex-1 h-3 rounded-full bg-black/8 dark:bg-white/8 animate-pulse" />
      ))}
    </div>
    {/* Rows */}
    {Array.from({ length: rows }).map((_, row) => (
      <div
        key={row}
        className="flex gap-4 px-4 py-3.5 border-b border-black/5 dark:border-white/5"
      >
        {Array.from({ length: cols }).map((_, col) => (
          <div
            key={col}
            className={cn(
              'flex-1 h-3 rounded-full animate-pulse',
              'bg-black/5 dark:bg-white/5',
              col === 0 && 'w-2/3 flex-none',
            )}
          />
        ))}
      </div>
    ))}
  </div>
)

export default SkeletonTable