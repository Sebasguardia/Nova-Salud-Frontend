import { useNavigate }  from 'react-router-dom'
import { Eye }          from 'lucide-react'
import { formatAmount } from '@/utils/formatCurrency'
import { formatDate }   from '@/utils/formatDate'
import Avatar     from '@/components/ui/Avatar'
import Badge      from '@/components/ui/Badge'
import IconButton from '@/components/ui/IconButton'
import type { Client } from '../types/clients.types'

interface Props { client: Client }

const ClientTableRow = ({ client }: Props) => {
  const navigate = useNavigate()

  return (
    <tr>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar name={client.name} size="sm" />
          <div>
            <p className="text-sm font-medium text-light-text dark:text-dark-text">
              {client.name}
            </p>
            {client.email && (
              <p className="text-[10px] text-light-muted dark:text-dark-muted">
                {client.email}
              </p>
            )}
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <span className="text-xs font-mono text-light-muted dark:text-dark-muted">
          {client.dni}
        </span>
      </td>
      <td className="px-4 py-3">
        <span className="text-xs text-light-muted dark:text-dark-muted">
          {client.phone ?? '—'}
        </span>
      </td>
      <td className="px-4 py-3">
        <span className="text-xs text-light-muted dark:text-dark-muted tabular-nums">
          {client.totalPurchases}
        </span>
      </td>
      <td className="px-4 py-3">
        <span className="text-sm font-semibold text-amber-main dark:text-amber-gold tabular-nums">
          {formatAmount(client.totalSpent)}
        </span>
      </td>
      <td className="px-4 py-3">
        {client.pointsBalance > 0 ? (
          <Badge variant="warning" size="sm">
            {client.pointsBalance} pts
          </Badge>
        ) : (
          <span className="text-xs text-light-muted dark:text-dark-muted">—</span>
        )}
      </td>
      <td className="px-4 py-3">
        <span className="text-xs text-light-muted dark:text-dark-muted">
          {client.lastPurchase ? formatDate(client.lastPurchase) : '—'}
        </span>
      </td>
      <td className="px-4 py-3">
        <IconButton
          icon={Eye}
          size="sm"
          tooltip="Ver perfil"
          onClick={() => navigate(`/clients/${client.id}`)}
        />
      </td>
    </tr>
  )
}

export default ClientTableRow