import { Check, X } from 'lucide-react'
import { cn } from '@/utils/cn'

interface Props {
  label:   string
  granted: boolean
}

const PermissionTag = ({ label, granted }: Props) => (
  <div className={cn(
    'inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs',
    granted
      ? 'bg-success-light text-success-main dark:bg-green-900/20 dark:text-green-400'
      : 'bg-black/5 text-light-muted dark:bg-white/5 dark:text-dark-muted line-through',
  )}>
    {granted ? <Check size={10} /> : <X size={10} />}
    {label}
  </div>
)

export default PermissionTag