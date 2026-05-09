import { formatAmount } from '@/utils/formatCurrency'
import { formatDate }   from '@/utils/formatDate'
import type { Client }  from '../types/clients.types'

interface Props { client: Client }

const Stat = ({ label, value }: { label: string; value: string }) => (
  <div className="flex flex-col gap-0.5">
    <span className="text-[10px] text-light-muted dark:text-dark-muted uppercase tracking-wide">
      {label}
    </span>
    <span className="text-sm font-semibold text-light-text dark:text-dark-text tabular-nums">
      {value}
    </span>
  </div>
)

const ClientStatsRow = ({ client }: Props) => (
  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 p-4 rounded-xl bg-black/2 dark:bg-white/3">
    <Stat label="Total compras"  value={String(client.totalPurchases)} />
    <Stat label="Total gastado"  value={formatAmount(client.totalSpent)} />
    <Stat label="Puntos"         value={`${client.pointsBalance} pts`} />
    <Stat label="Última compra"  value={client.lastPurchase ? formatDate(client.lastPurchase) : '—'} />
  </div>
)

export default ClientStatsRow