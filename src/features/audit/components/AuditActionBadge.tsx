import { ACTION_COLORS, ACTION_LABELS } from '../constants/audit.constants'
import { cn } from '@/utils/cn'

interface Props { action: string }

const AuditActionBadge = ({ action }: Props) => (
  <span className={cn(
    'inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium',
    ACTION_COLORS[action] ?? 'bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-white/60',
  )}>
    {ACTION_LABELS[action] ?? action}
  </span>
)

export default AuditActionBadge