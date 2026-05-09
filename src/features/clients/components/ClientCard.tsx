import { useNavigate }  from 'react-router-dom'
import { Eye }          from 'lucide-react'
import { formatAmount } from '@/utils/formatCurrency'
import { formatDate }   from '@/utils/formatDate'
import Avatar           from '@/components/ui/Avatar'
import Badge            from '@/components/ui/Badge'
import IconButton       from '@/components/ui/IconButton'
import type { Client }  from '../types/clients.types'

interface Props { client: Client }

const ClientCard = ({ client }: Props) => {
  const navigate = useNavigate()

  return (
    <div className="card p-4 flex items-center gap-4 hover:border-amber-main/20 dark:hover:border-amber-gold/20 transition-colors">
      <Avatar name={client.name} size="lg" />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <p className="text-sm font-medium text-light-text dark:text-dark-text">
            {client.name}
          </p>
          {client.pointsBalance > 0 && (
            <Badge variant="warning" size="sm">
              ⭐ {client.pointsBalance} pts
            </Badge>
          )}
        </div>
        <p className="text-xs font-mono text-light-muted dark:text-dark-muted mt-0.5">
          DNI: {client.dni}
          {client.phone && ` · ${client.phone}`}
        </p>
        <div className="flex items-center gap-3 mt-1 flex-wrap">
          <span className="text-[10px] text-light-muted dark:text-dark-muted">
            {client.totalPurchases} compra{client.totalPurchases !== 1 ? 's' : ''}
          </span>
          <span className="text-[10px] font-medium text-amber-main dark:text-amber-gold">
            {formatAmount(client.totalSpent)} total
          </span>
          {client.lastPurchase && (
            <span className="text-[10px] text-light-muted dark:text-dark-muted">
              Última: {formatDate(client.lastPurchase)}
            </span>
          )}
        </div>
      </div>

      <IconButton
        icon={Eye}
        size="sm"
        tooltip="Ver perfil"
        onClick={() => navigate(`/clients/${client.id}`)}
      />
    </div>
  )
}

export default ClientCard