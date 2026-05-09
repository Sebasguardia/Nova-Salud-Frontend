import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft, Download } from 'lucide-react'
import PageWrapper  from '@/components/layout/PageWrapper'
import PageHeader   from '@/components/layout/PageHeader'
import Button       from '@/components/ui/Button'
import Card         from '@/components/ui/Card'
import Badge        from '@/components/ui/Badge'
import Divider      from '@/components/ui/Divider'
import SkeletonCard from '@/components/feedback/SkeletonCard'
import { salesService }       from '../services/sales.service'
import { useReceiptDownload } from '../hooks/useReceiptDownload'
import { formatAmount }   from '@/utils/formatCurrency'
import { formatDateTime } from '@/utils/formatDate'
import { ROUTES } from '@/constants/routes'
import type { SaleDetail } from '../types/sales.types'

const Row = ({ label, value }: { label: string; value: string }) => (
  <div className="flex items-center justify-between py-2.5 border-b border-black/5 dark:border-white/5 last:border-0">
    <span className="text-xs text-light-muted dark:text-dark-muted">{label}</span>
    <span className="text-xs font-medium text-light-text dark:text-dark-text text-right max-w-[60%]">
      {value}
    </span>
  </div>
)

const SaleDetailPage = () => {
  const { id }      = useParams<{ id: string }>()
  const navigate    = useNavigate()
  const { download, loading: downloading } = useReceiptDownload()

  const [sale,    setSale]    = useState<SaleDetail | null>(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    const fetch = async () => {
      try {
        setLoading(true)
        const data = await salesService.getById(id)
        setSale(data)
      } catch {
        setError('No se pudo cargar el detalle de la venta')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  if (loading) return (
    <PageWrapper>
      <SkeletonCard lines={6} />
    </PageWrapper>
  )

  if (error || !sale) return (
    <PageWrapper>
      <div className="flex flex-col items-center gap-3 py-16">
        <p className="text-sm text-danger-main dark:text-red-400">{error ?? 'Venta no encontrada'}</p>
        <Button variant="secondary" icon={ArrowLeft} onClick={() => navigate(ROUTES.SALES_HISTORY)}>
          Volver al historial
        </Button>
      </div>
    </PageWrapper>
  )

  const itemCount = sale.items.reduce((s, i) => s + i.quantity, 0)

  return (
    <PageWrapper>
      <PageHeader
        title={`Venta ${sale.saleNumber}`}
        description={formatDateTime(sale.createdAt)}
        actions={
          <div className="flex gap-2">
            <Button
              variant="secondary"
              size="sm"
              icon={ArrowLeft}
              onClick={() => navigate(ROUTES.SALES_HISTORY)}
            >
              Volver
            </Button>
            {sale.receiptPath && (
              <Button
                size="sm"
                icon={Download}
                loading={downloading === sale.id}
                onClick={() => download(sale.id, sale.saleNumber)}
              >
                Descargar comprobante
              </Button>
            )}
          </div>
        }
      />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">

        {/* Left — items */}
        <div className="lg:col-span-2 flex flex-col gap-4">
          <Card>
            <div className="flex items-center justify-between mb-4">
              <p className="text-sm font-medium text-light-text dark:text-dark-text">
                Productos ({itemCount} ítem{itemCount !== 1 ? 's' : ''})
              </p>
            </div>

            <div className="flex flex-col">
              {/* Header */}
              <div className="grid grid-cols-[1fr_60px_80px_90px] gap-3 pb-2 border-b border-black/8 dark:border-white/8">
                {['Producto', 'Cant.', 'P. Unit', 'Subtotal'].map((h) => (
                  <span key={h} className="text-[10px] font-medium text-light-muted dark:text-dark-muted uppercase tracking-wide">
                    {h}
                  </span>
                ))}
              </div>

              {/* Rows */}
              {sale.items.map((item, i) => (
                <div
                  key={i}
                  className="grid grid-cols-[1fr_60px_80px_90px] gap-3 py-3 border-b border-black/5 dark:border-white/5 last:border-0 items-center"
                >
                  <div className="min-w-0">
                    <p className="text-sm text-light-text dark:text-dark-text truncate">
                      {item.product.commercialName}
                    </p>
                    <p className="text-[10px] font-mono text-light-muted dark:text-dark-muted">
                      {item.product.sku}
                    </p>
                  </div>
                  <span className="text-sm text-light-muted dark:text-dark-muted tabular-nums">
                    {item.quantity}
                  </span>
                  <span className="text-sm text-light-muted dark:text-dark-muted tabular-nums">
                    {formatAmount(Number(item.unitPrice))}
                  </span>
                  <span className="text-sm font-semibold text-amber-main dark:text-amber-gold tabular-nums">
                    {formatAmount(Number(item.subtotal))}
                  </span>
                </div>
              ))}
            </div>
          </Card>

          {sale.notes && (
            <Card>
              <p className="text-xs font-medium text-light-muted dark:text-dark-muted mb-1">Notas</p>
              <p className="text-sm text-light-text dark:text-dark-text">{sale.notes}</p>
            </Card>
          )}
        </div>

        {/* Right — resumen + meta */}
        <div className="flex flex-col gap-4">

          {/* Resumen económico */}
          <Card>
            <p className="text-sm font-medium text-light-text dark:text-dark-text mb-3">
              Resumen
            </p>
            <Row label="Subtotal"  value={formatAmount(Number(sale.subtotal))} />
            {Number(sale.discountAmount) > 0 && (
              <Row label="Descuento" value={`- ${formatAmount(Number(sale.discountAmount))}`} />
            )}
            <Row label="IGV (18%)" value={formatAmount(Number(sale.taxAmount))} />
            <Divider className="my-2" />
            <div className="flex items-center justify-between pt-1">
              <span className="text-sm font-bold text-light-text dark:text-dark-text">Total</span>
              <span className="text-lg font-bold text-amber-main dark:text-amber-gold tabular-nums">
                {formatAmount(Number(sale.total))}
              </span>
            </div>
            {sale.pointsEarned > 0 && (
              <div className="mt-3 flex items-center justify-between text-xs">
                <span className="text-light-muted dark:text-dark-muted">Puntos ganados</span>
                <Badge variant="warning">⭐ {sale.pointsEarned} pts</Badge>
              </div>
            )}
            {sale.pointsUsed > 0 && (
              <div className="flex items-center justify-between text-xs mt-1">
                <span className="text-light-muted dark:text-dark-muted">Puntos usados</span>
                <span className="text-light-text dark:text-dark-text">{sale.pointsUsed} pts</span>
              </div>
            )}
          </Card>

          {/* Info de la venta */}
          <Card>
            <p className="text-sm font-medium text-light-text dark:text-dark-text mb-3">
              Información
            </p>
            <Row label="N° Venta"   value={sale.saleNumber} />
            <Row label="Fecha"      value={formatDateTime(sale.createdAt)} />
            <Row label="Vendedor"   value={`${sale.user.firstName} ${sale.user.lastName}`} />
            {sale.client && (
              <>
                <Row label="Cliente" value={sale.client.name} />
                <Row label="DNI"     value={sale.client.dni} />
              </>
            )}
          </Card>

          {/* Estado del comprobante */}
          <Card>
            <div className="flex items-center justify-between">
              <p className="text-sm font-medium text-light-text dark:text-dark-text">
                Comprobante
              </p>
              <Badge variant={sale.receiptPath ? 'success' : 'neutral'}>
                {sale.receiptPath ? 'Generado' : 'No disponible'}
              </Badge>
            </div>
            {sale.receiptPath && (
              <Button
                variant="secondary"
                size="sm"
                icon={Download}
                fullWidth
                loading={downloading === sale.id}
                onClick={() => download(sale.id, sale.saleNumber)}
                className="mt-3"
              >
                Descargar PDF
              </Button>
            )}
          </Card>
        </div>
      </div>
    </PageWrapper>
  )
}

export default SaleDetailPage