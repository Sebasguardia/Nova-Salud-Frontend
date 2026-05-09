import { MODULE_COLORS, MODULE_LABELS } from '../constants/audit.constants'
import { cn } from '@/utils/cn'

interface Props { module: string }

const AuditModuleBadge = ({ module }: Props) => (
  <span className={cn(
    'inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium',
    MODULE_COLORS[module] ?? 'bg-gray-100 text-gray-600 dark:bg-white/10 dark:text-white/60',
  )}>
    {MODULE_LABELS[module] ?? module}
  </span>
)

export default AuditModuleBadge