import { Eye, Download, ExternalLink } from 'lucide-react'
import { useNavigate }    from 'react-router-dom'
import { formatAmount }   from '@/utils/formatCurrency'
import { formatDateTime } from '@/utils/formatDate'
import IconButton from '@/components/ui/IconButton'
import Spinner    from '@/components/feedback/Spinner'
import { useReceiptDownload } from '../hooks/useReceiptDownload'
import type { SaleDetail }    from '../types/sales.types'

interface Props {
  sale:   SaleDetail
  onView: (sale: SaleDetail) => void
}

const SaleHistoryRow = ({ sale, onView }: Props) => {
  const { download, loading } = useReceiptDownload()
  const navigate              = useNavigate()
  const itemCount = sale.items.reduce((s, i) => s + i.quantity, 0)

  return (
    <tr>
      <td className="px-4 py-3">
        <span className="text-xs font-mono font-medium text-light-text dark:text-dark-text">
          {sale.saleNumber}
        </span>
      </td>
      <td className="px-4 py-3">
        <span className="text-xs text-light-muted dark:text-dark-muted">
          {formatDateTime(sale.createdAt)}
        </span>
      </td>
      <td className="px-4 py-3">
        <span className="text-xs text-light-muted dark:text-dark-muted">
          {sale.client?.name ?? '—'}
        </span>
      </td>
      <td className="px-4 py-3">
        <span className="text-xs text-light-muted dark:text-dark-muted">
          {itemCount} ítem{itemCount !== 1 ? 's' : ''}
        </span>
      </td>
      <td className="px-4 py-3">
        <span className="text-sm font-semibold text-amber-main dark:text-amber-gold tabular-nums">
          {formatAmount(Number(sale.total))}
        </span>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-1">
          <IconButton
            icon={Eye}
            size="sm"
            tooltip="Vista rápida"
            onClick={() => onView(sale)}
          />
          <IconButton
            icon={ExternalLink}
            size="sm"
            tooltip="Ver detalle completo"
            onClick={() => navigate(`/sales/${sale.id}`)}
          />
          {sale.receiptPath && (
            loading === sale.id
              ? <Spinner size="sm" />
              : <IconButton
                  icon={Download}
                  size="sm"
                  tooltip="Descargar comprobante"
                  onClick={() => download(sale.id, sale.saleNumber)}
                />
          )}
        </div>
      </td>
    </tr>
  )
}

export default SaleHistoryRow