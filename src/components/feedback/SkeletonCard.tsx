import { cn } from '@/utils/cn'

interface SkeletonCardProps {
  className?: string
  lines?:     number
}

const SkeletonCard = ({ className, lines = 3 }: SkeletonCardProps) => (
  <div className={cn('card p-4 flex flex-col gap-3', className)}>
    <div className="flex items-center gap-3">
      <div className="w-9 h-9 rounded-full bg-black/8 dark:bg-white/8 animate-pulse flex-shrink-0" />
      <div className="flex-1 flex flex-col gap-2">
        <div className="h-3 w-2/3 rounded-full bg-black/8 dark:bg-white/8 animate-pulse" />
        <div className="h-2.5 w-1/3 rounded-full bg-black/6 dark:bg-white/6 animate-pulse" />
      </div>
    </div>
    <div className="flex flex-col gap-2 pt-1">
      {Array.from({ length: lines }).map((_, i) => (
        <div
          key={i}
          className={cn(
            'h-2.5 rounded-full bg-black/6 dark:bg-white/6 animate-pulse',
            i === lines - 1 ? 'w-3/5' : 'w-full',
          )}
        />
      ))}
    </div>
  </div>
)

export default SkeletonCard