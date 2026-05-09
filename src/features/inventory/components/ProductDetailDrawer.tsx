import { formatAmount } from '@/utils/formatCurrency'
import { formatDate }   from '@/utils/formatDate'
import Drawer    from '@/components/ui/Drawer'
import Badge     from '@/components/ui/Badge'
import StockBadge  from './StockBadge'
import ExpiryBadge from './ExpiryBadge'
import type { Product } from '../types/inventory.types'

interface Props {
  product:  Product | null
  onClose:  () => void
}

const Row = ({ label, value }: { label: string; value?: string | null }) => {
  if (!value) return null
  return (
    <div className="flex justify-between gap-4 py-2.5 border-b border-black/5 dark:border-white/5 last:border-0">
      <span className="text-xs text-light-muted dark:text-dark-muted flex-shrink-0">{label}</span>
      <span className="text-xs text-light-text dark:text-dark-text text-right break-all">{value}</span>
    </div>
  )
}

const ProductDetailDrawer = ({ product, onClose }: Props) => (
  <Drawer isOpen={!!product} onClose={onClose} title="Detalle del producto" width="w-[420px]">
    {product && (
      <div className="flex flex-col gap-4">
        {/* Header */}
        <div className="flex flex-col gap-1.5">
          <h3 className="font-semibold text-light-text dark:text-dark-text">
            {product.commercialName}
          </h3>
          {product.genericName && (
            <p className="text-xs text-light-muted dark:text-dark-muted">{product.genericName}</p>
          )}
          <div className="flex flex-wrap gap-2 mt-1">
            <StockBadge status={product.stockStatus} stock={product.currentStock} />
            <ExpiryBadge status={product.expiryStatus} date={product.expirationDate} />
          </div>
        </div>

        {/* Info */}
        <div className="card p-4">
          <Row label="Categoría"       value={product.category} />
          <Row label="Forma farm."     value={product.pharmaceuticalForm} />
          <Row label="Concentración"   value={product.concentration} />
          <Row label="Presentación"    value={product.presentation} />
          <Row label="Laboratorio"     value={product.laboratory} />
        </div>

        <div className="card p-4">
          <Row label="SKU"             value={product.sku} />
          <Row label="Código barras"   value={product.barcode} />
          <Row label="Lote"            value={product.lot} />
          <Row label="Ubicación"       value={product.physicalLocation} />
        </div>

        <div className="card p-4">
          <Row label="Precio compra"   value={formatAmount(Number(product.purchasePrice))} />
          <Row label="Precio venta"    value={formatAmount(Number(product.salePrice))} />
          <Row label="Unidad venta"    value={product.saleUnit} />
          <Row label="IGV"             value={product.taxApplicable ? 'Sí aplica' : 'No aplica'} />
        </div>

        <div className="card p-4">
          <Row label="Stock actual"    value={String(product.currentStock)} />
          <Row label="Stock mínimo"    value={String(product.minimumStock)} />
          <Row label="Vencimiento"     value={product.expirationDate ? formatDate(product.expirationDate) : undefined} />
          <Row label="Creado"          value={formatDate(product.createdAt)} />
        </div>
      </div>
    )}
  </Drawer>
)

export default ProductDetailDrawer