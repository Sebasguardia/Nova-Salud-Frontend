import { cn } from '@/utils/cn'

interface ProgressBarProps {
  value:      number
  max?:       number
  variant?:   'success' | 'warning' | 'danger' | 'default'
  size?:      'sm' | 'md'
  showLabel?: boolean
  className?: string
}

const trackColors = {
  default: 'bg-black/5 dark:bg-white/5',
  success: 'bg-success-light dark:bg-green-900/20',
  warning: 'bg-warning-light dark:bg-amber-900/20',
  danger:  'bg-danger-light  dark:bg-red-900/20',
}

const fillColors = {
  default: 'bg-amber-main dark:bg-amber-gold',
  success: 'bg-success-main dark:bg-green-400',
  warning: 'bg-warning-main dark:bg-amber-400',
  danger:  'bg-danger-main  dark:bg-red-400',
}

const ProgressBar = ({
  value, max = 100, variant = 'default',
  size = 'md', showLabel, className,
}: ProgressBarProps) => {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))

  return (
    <div className={cn('w-full', className)}>
      <div className={cn(
        'w-full rounded-full overflow-hidden',
        size === 'sm' ? 'h-1.5' : 'h-2',
        trackColors[variant],
      )}>
        <div
          className={cn('h-full rounded-full transition-all duration-500', fillColors[variant])}
          style={{ width: `${pct}%` }}
        />
      </div>
      {showLabel && (
        <span className="text-xs text-light-muted dark:text-dark-muted mt-1 block">
          {Math.round(pct)}%
        </span>
      )}
    </div>
  )
}

export default ProgressBar