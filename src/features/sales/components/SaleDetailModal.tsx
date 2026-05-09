import { Download }     from 'lucide-react'
import Modal            from '@/components/ui/Modal'
import Button           from '@/components/ui/Button'
import Divider          from '@/components/ui/Divider'
import { formatAmount } from '@/utils/formatCurrency'
import { formatDateTime } from '@/utils/formatDate'
import { useReceiptDownload } from '../hooks/useReceiptDownload'
import type { SaleDetail }    from '../types/sales.types'

interface Props {
  sale:    SaleDetail | null
  onClose: () => void
}

const SaleDetailModal = ({ sale, onClose }: Props) => {
  const { download, loading } = useReceiptDownload()

  if (!sale) return null

  return (
    <Modal
      isOpen={!!sale}
      onClose={onClose}
      title={`Detalle — ${sale.saleNumber}`}
      size="md"
      footer={
        sale.receiptPath ? (
          <Button
            size="sm"
            icon={Download}
            loading={loading === sale.id}
            onClick={() => download(sale.id, sale.saleNumber)}
          >
            Descargar comprobante
          </Button>
        ) : undefined
      }
    >
      <div className="flex flex-col gap-3 max-h-[60vh] overflow-y-auto pr-1">
        {/* Meta */}
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div><p className="text-light-muted dark:text-dark-muted">Fecha</p><p className="font-medium">{formatDateTime(sale.createdAt)}</p></div>
          <div><p className="text-light-muted dark:text-dark-muted">Vendedor</p><p className="font-medium">{sale.user.firstName} {sale.user.lastName}</p></div>
          {sale.client && (
            <div className="col-span-2"><p className="text-light-muted dark:text-dark-muted">Cliente</p><p className="font-medium">{sale.client.name} — {sale.client.dni}</p></div>
          )}
        </div>

        <Divider />

        {/* Items */}
        <div className="flex flex-col gap-2">
          {sale.items.map((item, i) => (
            <div key={i} className="flex items-center justify-between gap-3 text-xs">
              <div className="flex-1 min-w-0">
                <p className="font-medium text-light-text dark:text-dark-text truncate">{item.product.commercialName}</p>
                <p className="text-light-muted dark:text-dark-muted">{formatAmount(Number(item.unitPrice))} × {item.quantity}</p>
              </div>
              <span className="font-semibold text-amber-main dark:text-amber-gold tabular-nums flex-shrink-0">
                {formatAmount(Number(item.subtotal))}
              </span>
            </div>
          ))}
        </div>

        <Divider />

        {/* Totales */}
        <div className="flex flex-col gap-1.5 text-xs">
          <div className="flex justify-between"><span className="text-light-muted dark:text-dark-muted">Subtotal</span><span className="tabular-nums">{formatAmount(Number(sale.subtotal))}</span></div>
          {Number(sale.discountAmount) > 0 && (
            <div className="flex justify-between"><span className="text-success-main dark:text-green-400">Descuento</span><span className="text-success-main dark:text-green-400 tabular-nums">- {formatAmount(Number(sale.discountAmount))}</span></div>
          )}
          <div className="flex justify-between"><span className="text-light-muted dark:text-dark-muted">IGV (18%)</span><span className="tabular-nums">{formatAmount(Number(sale.taxAmount))}</span></div>
          <div className="flex justify-between text-sm font-bold pt-1 border-t border-black/8 dark:border-white/8">
            <span>Total</span>
            <span className="text-amber-main dark:text-amber-gold tabular-nums">{formatAmount(Number(sale.total))}</span>
          </div>
          {sale.pointsEarned > 0 && (
            <p className="text-[10px] text-center text-light-muted dark:text-dark-muted">⭐ {sale.pointsEarned} puntos ganados</p>
          )}
        </div>
      </div>
    </Modal>
  )
}

export default SaleDetailModal