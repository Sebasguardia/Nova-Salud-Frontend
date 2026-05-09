import { cn } from '@/utils/cn'

interface SkeletonTextProps {
  lines?:     number
  className?: string
}

const SkeletonText = ({ lines = 1, className }: SkeletonTextProps) => (
  <div className={cn('flex flex-col gap-2', className)}>
    {Array.from({ length: lines }).map((_, i) => (
      <div
        key={i}
        className={cn(
          'h-3 rounded-full bg-black/8 dark:bg-white/8 animate-pulse',
          i === lines - 1 && lines > 1 ? 'w-3/4' : 'w-full',
        )}
      />
    ))}
  </div>
)

export default SkeletonText