import { Eye, Pencil, Trash2 } from 'lucide-react'
import { formatAmount } from '@/utils/formatCurrency'
import { formatDate }   from '@/utils/formatDate'
import IconButton  from '@/components/ui/IconButton'
import StockBadge  from './StockBadge'
import ExpiryBadge from './ExpiryBadge'
import { usePermission } from '@/hooks/usePermission'
import type { Product } from '../types/inventory.types'

interface Props {
  product:   Product
  onView:    (p: Product) => void
  onEdit:    (p: Product) => void
  onDelete:  (id: string, name: string) => void
}

const ProductTableRow = ({ product, onView, onEdit, onDelete }: Props) => {
  const { canEdit, canDelete } = usePermission('inventory')

  return (
    <tr>
      <td className="px-4 py-3">
        <div className="flex flex-col">
          <span className="text-sm font-medium text-light-text dark:text-dark-text">
            {product.commercialName}
          </span>
          {product.genericName && (
            <span className="text-[10px] text-light-muted dark:text-dark-muted">
              {product.genericName}
            </span>
          )}
        </div>
      </td>
      <td className="px-4 py-3">
        <span className="text-xs font-mono text-light-muted dark:text-dark-muted">
          {product.sku}
        </span>
      </td>
      <td className="px-4 py-3">
        <span className="text-xs text-light-muted dark:text-dark-muted">
          {product.category}
        </span>
      </td>
      <td className="px-4 py-3">
        <StockBadge status={product.stockStatus} stock={product.currentStock} pulse />
      </td>
      <td className="px-4 py-3">
        <span className="text-sm font-medium text-amber-main dark:text-amber-gold tabular-nums">
          {formatAmount(Number(product.salePrice))}
        </span>
      </td>
      <td className="px-4 py-3">
        <ExpiryBadge status={product.expiryStatus} date={product.expirationDate} />
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-1">
          <IconButton icon={Eye}    size="sm" tooltip="Ver detalle" onClick={() => onView(product)} />
          {canEdit   && <IconButton icon={Pencil} size="sm" tooltip="Editar"     onClick={() => onEdit(product)} />}
          {canDelete && <IconButton icon={Trash2} size="sm" tooltip="Eliminar"   onClick={() => onDelete(product.id, product.commercialName)} />}
        </div>
      </td>
    </tr>
  )
}

export default ProductTableRow