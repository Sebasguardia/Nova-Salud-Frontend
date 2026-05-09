import { formatAmount }  from '@/utils/formatCurrency'
import { formatDate }    from '@/utils/formatDate'
import Table       from '@/components/ui/Table'
import TableHeader from '@/components/ui/TableHeader'
import TableBody   from '@/components/ui/TableBody'
import type { ClientHistory } from '../types/clients.types'

interface Props { history: ClientHistory[] }

const COLS = [
  { key: 'saleNumber', label: 'N° Venta', width: '120px' },
  { key: 'createdAt',  label: 'Fecha',    width: '110px' },
  { key: 'total',      label: 'Total',    width: '100px' },
  { key: 'earned',     label: 'Ganados',  width: '90px' },
  { key: 'used',       label: 'Usados',   width: '90px' },
]

const PointsHistoryTable = ({ history }: Props) => (
  <div className="card overflow-hidden p-0">
    <Table>
      <TableHeader columns={COLS} />
      <TableBody>
        {history.map((h) => (
          <tr key={h.id}>
            <td className="px-4 py-2.5">
              <span className="text-xs font-mono text-light-text dark:text-dark-text">
                {h.saleNumber}
              </span>
            </td>
            <td className="px-4 py-2.5">
              <span className="text-xs text-light-muted dark:text-dark-muted">
                {formatDate(h.createdAt)}
              </span>
            </td>
            <td className="px-4 py-2.5">
              <span className="text-sm font-semibold text-amber-main dark:text-amber-gold tabular-nums">
                {formatAmount(Number(h.total))}
              </span>
            </td>
            <td className="px-4 py-2.5">
              {h.pointsEarned > 0 ? (
                <span className="text-xs text-success-main dark:text-green-400 font-medium">
                  +{h.pointsEarned}
                </span>
              ) : (
                <span className="text-xs text-light-muted dark:text-dark-muted">—</span>
              )}
            </td>
            <td className="px-4 py-2.5">
              {h.pointsUsed > 0 ? (
                <span className="text-xs text-danger-main dark:text-red-400 font-medium">
                  -{h.pointsUsed}
                </span>
              ) : (
                <span className="text-xs text-light-muted dark:text-dark-muted">—</span>
              )}
            </td>
          </tr>
        ))}
      </TableBody>
    </Table>
  </div>
)

export default PointsHistoryTable