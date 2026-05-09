import { Trophy }       from 'lucide-react'
import { formatAmount } from '@/utils/formatCurrency'
import Avatar     from '@/components/ui/Avatar'
import SkeletonTable from '@/components/feedback/SkeletonTable'
import EmptyState from '@/components/feedback/EmptyState'
import type { TopClient } from '../types/reports.types'

interface Props {
  clients: TopClient[]
  loading: boolean
}

const MEDALS = ['🥇', '🥈', '🥉']

const ClientRankingTable = ({ clients, loading }: Props) => {
  if (loading) return <SkeletonTable rows={5} cols={4} />

  if (!clients.length) return (
    <EmptyState icon={Trophy} title="Sin datos" description="No hay clientes con compras en el período" />
  )

  return (
    <div className="flex flex-col divide-y divide-black/5 dark:divide-white/5">
      {clients.map((client, i) => (
        <div key={client.clientId} className="flex items-center gap-3 py-3 first:pt-0 last:pb-0">
          <div className="w-8 text-center flex-shrink-0">
            {i < 3 ? (
              <span className="text-base">{MEDALS[i]}</span>
            ) : (
              <span className="text-xs font-medium text-light-muted dark:text-dark-muted">
                #{i + 1}
              </span>
            )}
          </div>

          <Avatar name={client.name} size="sm" />

          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-light-text dark:text-dark-text truncate">
              {client.name}
            </p>
            <p className="text-[10px] font-mono text-light-muted dark:text-dark-muted">
              DNI: {client.dni} · {client.totalPurchases} compra{client.totalPurchases !== 1 ? 's' : ''}
            </p>
          </div>

          <span className="text-sm font-bold text-amber-main dark:text-amber-gold tabular-nums flex-shrink-0">
            {formatAmount(client.totalSpent)}
          </span>
        </div>
      ))}
    </div>
  )
}

export default ClientRankingTable