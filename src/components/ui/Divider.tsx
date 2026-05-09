import { cn } from '@/utils/cn'

interface DividerProps {
  label?:     string
  className?: string
  vertical?:  boolean
}

const Divider = ({ label, className, vertical }: DividerProps) => {
  if (vertical) return (
    <div className={cn('w-px bg-black/8 dark:bg-white/8 self-stretch', className)} />
  )

  if (label) return (
    <div className={cn('flex items-center gap-3', className)}>
      <div className="flex-1 h-px bg-black/8 dark:bg-white/8" />
      <span className="text-xs text-light-muted dark:text-dark-muted">{label}</span>
      <div className="flex-1 h-px bg-black/8 dark:bg-white/8" />
    </div>
  )

  return <div className={cn('h-px bg-black/8 dark:bg-white/8', className)} />
}

export default Divider