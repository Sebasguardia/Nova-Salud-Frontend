import Table        from '@/components/ui/Table'
import TableHeader  from '@/components/ui/TableHeader'
import TableBody    from '@/components/ui/TableBody'
import Pagination   from '@/components/ui/Pagination'
import SkeletonTable from '@/components/feedback/SkeletonTable'
import EmptyState   from '@/components/feedback/EmptyState'
import { Receipt }  from 'lucide-react'
import SaleHistoryRow from './SaleHistoryRow'
import { useSalesStore } from '../stores/sales.store'
import type { SaleDetail } from '../types/sales.types'

interface Props {
  loading: boolean
  onView:  (sale: SaleDetail) => void
}

const COLS = [
  { key: 'saleNumber', label: 'N° Venta',  width: '120px' },
  { key: 'createdAt',  label: 'Fecha/Hora', width: '160px' },
  { key: 'client',     label: 'Cliente' },
  { key: 'items',      label: 'Ítems',     width: '80px' },
  { key: 'total',      label: 'Total',     width: '100px' },
  { key: 'actions',    label: '',          width: '80px' },
]

const SaleHistoryTable = ({ loading, onView }: Props) => {
  const { sales, page, totalPages, setPage } = useSalesStore()

  if (loading) return <SkeletonTable rows={8} cols={6} />

  if (sales.length === 0) return (
    <EmptyState
      icon={Receipt}
      title="Sin ventas"
      description="No hay ventas que coincidan con los filtros aplicados"
    />
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="card overflow-hidden p-0">
        <Table>
          <TableHeader columns={COLS} />
          <TableBody>
            {sales.map((sale) => (
              <SaleHistoryRow key={sale.id} sale={sale} onView={onView} />
            ))}
          </TableBody>
        </Table>
      </div>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={setPage} />
    </div>
  )
}

export default SaleHistoryTable