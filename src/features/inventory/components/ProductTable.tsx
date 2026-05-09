import Table        from '@/components/ui/Table'
import TableHeader  from '@/components/ui/TableHeader'
import TableBody    from '@/components/ui/TableBody'
import Pagination   from '@/components/ui/Pagination'
import SkeletonTable from '@/components/feedback/SkeletonTable'
import EmptyState   from '@/components/feedback/EmptyState'
import { Package }  from 'lucide-react'
import { useInventoryStore } from '../stores/inventory.store'
import { useProductFilters } from '../hooks/useProductFilters'
import ProductTableRow from './ProductTableRow'
import type { Product } from '../types/inventory.types'

interface Props {
  loading:  boolean
  onView:   (p: Product) => void
  onEdit:   (p: Product) => void
  onDelete: (id: string, name: string) => void
}

const COLS = [
  { key: 'commercialName', label: 'Producto',    sortable: true, width: '240px' },
  { key: 'sku',            label: 'SKU',          sortable: false, width: '100px' },
  { key: 'category',       label: 'Categoría',   sortable: true },
  { key: 'currentStock',   label: 'Stock',        sortable: true },
  { key: 'salePrice',      label: 'Precio venta', sortable: true },
  { key: 'expirationDate', label: 'Vencimiento',  sortable: true },
  { key: 'actions',        label: '',             width: '100px' },
]

const ProductTable = ({ loading, onView, onEdit, onDelete }: Props) => {
  const { products, totalPages, page } = useInventoryStore()
  const { setPage, setSortBy, filters } = useProductFilters()

  if (loading) return <SkeletonTable rows={8} cols={7} />

  if (products.length === 0) return (
    <EmptyState
      icon={Package}
      title="Sin productos"
      description="No hay productos que coincidan con los filtros aplicados"
    />
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="card overflow-hidden p-0">
        <Table>
          <TableHeader
            columns={COLS}
            sortKey={filters.sortBy}
            sortDir="asc"
            onSort={setSortBy}
          />
          <TableBody>
            {products.map((p) => (
              <ProductTableRow
                key={p.id}
                product={p}
                onView={onView}
                onEdit={onEdit}
                onDelete={onDelete}
              />
            ))}
          </TableBody>
        </Table>
      </div>

      <Pagination
        currentPage={page}
        totalPages={totalPages}
        onPageChange={setPage}
      />
    </div>
  )
}

export default ProductTable