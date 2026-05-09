import { cn } from '@/utils/cn'
import { EXPIRY_STATUS_CONFIG } from '../constants/inventory.constants'
import { formatDate } from '@/utils/formatDate'
import type { ExpiryStatus } from '../types/inventory.types'

interface Props {
  status: ExpiryStatus
  date?:  string | null
}

const ExpiryBadge = ({ status, date }: Props) => {
  if (status === 'ok') return (
    <span className="text-xs text-light-muted dark:text-dark-muted">
      {date ? formatDate(date) : '—'}
    </span>
  )

  const cfg = EXPIRY_STATUS_CONFIG[status]
  return (
    <span className={cn('text-xs font-medium', cfg.color)}>
      {date ? formatDate(date) : '—'} · {cfg.label}
    </span>
  )
}

export default ExpiryBadge