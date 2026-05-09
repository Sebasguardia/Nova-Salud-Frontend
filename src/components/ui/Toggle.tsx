import { cn } from '@/utils/cn'

interface ToggleProps {
  checked:   boolean
  onChange:  (v: boolean) => void
  label?:    string
  size?:     'sm' | 'md'
  disabled?: boolean
}

const Toggle = ({ checked, onChange, label, size = 'md', disabled }: ToggleProps) => {
  const track = size === 'sm' ? 'w-8 h-4'  : 'w-10 h-5'
  const thumb = size === 'sm' ? 'w-3 h-3'  : 'w-3.5 h-3.5'
  const translateX = checked
    ? (size === 'sm' ? 'translate-x-4' : 'translate-x-5')
    : 'translate-x-0.5'

  return (
    <label className={cn('inline-flex items-center gap-2.5', disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer')}>
      <div
        className={cn(
          'relative rounded-full transition-colors duration-200 flex-shrink-0',
          track,
          checked
            ? 'bg-amber-main dark:bg-amber-gold'
            : 'bg-black/15 dark:bg-white/15',
        )}
        onClick={() => !disabled && onChange(!checked)}
      >
        <div className={cn(
          'absolute top-0.5 rounded-full bg-white transition-transform duration-200 shadow-sm',
          thumb,
          translateX,
        )} />
      </div>
      {label && (
        <span className="text-sm text-light-text dark:text-dark-text select-none">
          {label}
        </span>
      )}
    </label>
  )
}

export default Toggle