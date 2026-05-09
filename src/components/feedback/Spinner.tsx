import { cn } from '@/utils/cn'

interface SpinnerProps {
  size?:      'sm' | 'md' | 'lg'
  className?: string
}

const sizes = { sm: 'w-4 h-4', md: 'w-6 h-6', lg: 'w-9 h-9' }
const strokes = { sm: 2.5, md: 2.5, lg: 2 }

const Spinner = ({ size = 'md', className }: SpinnerProps) => (
  <svg
    className={cn('animate-spin text-amber-main dark:text-amber-gold', sizes[size], className)}
    viewBox="0 0 24 24"
    fill="none"
  >
    <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth={strokes[size]} strokeOpacity="0.2" />
    <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth={strokes[size]} strokeLinecap="round" />
  </svg>
)

export default Spinner