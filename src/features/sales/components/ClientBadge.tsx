import { X, User } from 'lucide-react'
import type { ClientInfo } from '../types/sales.types'

interface Props {
  client:       ClientInfo
  onRemove:     () => void
}

const ClientBadge = ({ client, onRemove }: Props) => (
  <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-amber-main/8 dark:bg-amber-gold/8 border border-amber-main/20 dark:border-amber-gold/20">
    <div className="flex items-center gap-2 min-w-0">
      <User size={14} className="text-amber-main dark:text-amber-gold flex-shrink-0" />
      <div className="min-w-0">
        <p className="text-xs font-medium text-light-text dark:text-dark-text truncate">
          {client.name}
        </p>
        <p className="text-[10px] text-light-muted dark:text-dark-muted">
          DNI: {client.dni}
          {client.pointsBalance !== undefined && ` · ${client.pointsBalance} pts`}
        </p>
      </div>
    </div>
    <button
      onClick={onRemove}
      aria-label="Quitar cliente"
      className="text-light-muted dark:text-dark-muted hover:text-danger-main dark:hover:text-red-400 transition-colors flex-shrink-0"
    >
      <X size={13} />
    </button>
  </div>
)

export default ClientBadge