import Table        from '@/components/ui/Table'
import TableHeader  from '@/components/ui/TableHeader'
import TableBody    from '@/components/ui/TableBody'
import Pagination   from '@/components/ui/Pagination'
import SkeletonTable from '@/components/feedback/SkeletonTable'
import EmptyState   from '@/components/feedback/EmptyState'
import { Users }    from 'lucide-react'
import ClientTableRow from './ClientTableRow'
import type { Client } from '../types/clients.types'

interface Props {
  clients:    Client[]
  loading:    boolean
  page:       number
  totalPages: number
  onPageChange:(p: number) => void
}

const COLS = [
  { key: 'name',          label: 'Cliente' },
  { key: 'dni',           label: 'DNI',            width: '100px' },
  { key: 'phone',         label: 'Teléfono',       width: '110px' },
  { key: 'totalPurchases',label: 'Compras',        width: '80px' },
  { key: 'totalSpent',    label: 'Total gastado',  width: '120px' },
  { key: 'pointsBalance', label: 'Puntos',         width: '90px' },
  { key: 'lastPurchase',  label: 'Última compra',  width: '120px' },
  { key: 'actions',       label: '',               width: '60px' },
]

const ClientTable = ({ clients, loading, page, totalPages, onPageChange }: Props) => {
  if (loading) return <SkeletonTable rows={8} cols={8} />

  if (clients.length === 0) return (
    <EmptyState
      icon={Users}
      title="Sin clientes"
      description="Los clientes aparecen automáticamente al registrar una venta con DNI"
    />
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="card overflow-hidden p-0">
        <Table>
          <TableHeader columns={COLS} />
          <TableBody>
            {clients.map((c) => (
              <ClientTableRow key={c.id} client={c} />
            ))}
          </TableBody>
        </Table>
      </div>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={onPageChange} />
    </div>
  )
}

export default ClientTable