import { Download, Plus } from 'lucide-react'
import { motion } from 'motion/react'
import { formatAmount } from '@/utils/formatCurrency'
import { formatDateTime } from '@/utils/formatDate'
import Button from '@/components/ui/Button'
import Divider from '@/components/ui/Divider'
import { useReceiptDownload } from '../hooks/useReceiptDownload'
import type { SaleDetail } from '../types/sales.types'

interface Props {
  sale:     SaleDetail
  onNewSale:() => void
}

const ReceiptPreview = ({ sale, onNewSale }: Props) => {
  const { download, loading } = useReceiptDownload()

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      className="flex flex-col gap-4"
    >
      {/* Success header */}
      <div className="flex flex-col items-center gap-2 py-4">
        <div className="w-14 h-14 rounded-full bg-success-light dark:bg-green-900/30 flex items-center justify-center">
          <span className="text-2xl">✓</span>
        </div>
        <p className="text-sm font-semibold text-light-text dark:text-dark-text">
          Venta registrada
        </p>
        <p className="text-xs font-mono text-light-muted dark:text-dark-muted">
          {sale.saleNumber}
        </p>
      </div>

      {/* Details */}
      <div className="card p-4 flex flex-col gap-2">
        <div className="flex justify-between text-xs">
          <span className="text-light-muted dark:text-dark-muted">Fecha</span>
          <span className="text-light-text dark:text-dark-text">{formatDateTime(sale.createdAt)}</span>
        </div>
        {sale.client && (
          <div className="flex justify-between text-xs">
            <span className="text-light-muted dark:text-dark-muted">Cliente</span>
            <span className="text-light-text dark:text-dark-text">{sale.client.name}</span>
          </div>
        )}
        <div className="flex justify-between text-xs">
          <span className="text-light-muted dark:text-dark-muted">Ítems</span>
          <span className="text-light-text dark:text-dark-text">
            {sale.items.reduce((s, i) => s + i.quantity, 0)}
          </span>
        </div>

        <Divider className="my-1" />

        {Number(sale.discountAmount) > 0 && (
          <div className="flex justify-between text-xs">
            <span className="text-success-main dark:text-green-400">Descuento</span>
            <span className="text-success-main dark:text-green-400">
              - {formatAmount(Number(sale.discountAmount))}
            </span>
          </div>
        )}
        <div className="flex justify-between text-xs">
          <span className="text-light-muted dark:text-dark-muted">IGV</span>
          <span className="text-light-text dark:text-dark-text">{formatAmount(Number(sale.taxAmount))}</span>
        </div>
        <div className="flex justify-between text-sm font-semibold">
          <span className="text-light-text dark:text-dark-text">Total</span>
          <span className="text-amber-main dark:text-amber-gold tabular-nums">
            {formatAmount(Number(sale.total))}
          </span>
        </div>

        {sale.pointsEarned > 0 && (
          <p className="text-[10px] text-center text-light-muted dark:text-dark-muted mt-1">
            ⭐ {sale.pointsEarned} puntos ganados
          </p>
        )}
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        {sale.receiptPath && (
          <Button
            variant="secondary"
            size="sm"
            icon={Download}
            loading={loading === sale.id}
            onClick={() => download(sale.id, sale.saleNumber)}
            className="flex-1"
          >
            Comprobante
          </Button>
        )}
        <Button
          size="sm"
          icon={Plus}
          onClick={onNewSale}
          className="flex-1"
        >
          Nueva venta
        </Button>
      </div>
    </motion.div>
  )
}

export default ReceiptPreview