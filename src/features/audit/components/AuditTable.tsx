import { ClipboardList } from 'lucide-react'
import Table        from '@/components/ui/Table'
import TableHeader  from '@/components/ui/TableHeader'
import TableBody    from '@/components/ui/TableBody'
import Pagination   from '@/components/ui/Pagination'
import SkeletonTable from '@/components/feedback/SkeletonTable'
import EmptyState   from '@/components/feedback/EmptyState'
import AuditTableRow from './AuditTableRow'
import type { AuditEntry } from '../types/audit.types'

interface Props {
  logs:        AuditEntry[]
  loading:     boolean
  page:        number
  totalPages:  number
  onPageChange:(p: number) => void
  onView:      (id: string) => void
}

const COLS = [
  { key: 'createdAt',  label: 'Fecha/Hora',  width: '150px' },
  { key: 'user',       label: 'Usuario' },
  { key: 'module',     label: 'Módulo',      width: '110px' },
  { key: 'action',     label: 'Acción',      width: '120px' },
  { key: 'description',label: 'Descripción' },
  { key: 'actions',    label: '',            width: '60px'  },
]

const AuditTable = ({ logs, loading, page, totalPages, onPageChange, onView }: Props) => {
  if (loading) return <SkeletonTable rows={10} cols={6} />

  if (!logs.length) return (
    <EmptyState
      icon={ClipboardList}
      title="Sin registros"
      description="No hay logs que coincidan con los filtros aplicados"
    />
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="card overflow-hidden p-0">
        <Table>
          <TableHeader columns={COLS} />
          <TableBody>
            {logs.map((log) => (
              <AuditTableRow key={log.id} log={log} onView={onView} />
            ))}
          </TableBody>
        </Table>
      </div>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={onPageChange} />
    </div>
  )
}

export default AuditTable