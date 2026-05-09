import { UserCog } from 'lucide-react'
import Table        from '@/components/ui/Table'
import TableHeader  from '@/components/ui/TableHeader'
import TableBody    from '@/components/ui/TableBody'
import Pagination   from '@/components/ui/Pagination'
import SkeletonTable from '@/components/feedback/SkeletonTable'
import EmptyState   from '@/components/feedback/EmptyState'
import UserTableRow from './UserTableRow'
import type { UserData } from '../types/users.types'

interface Props {
  users:       UserData[]
  loading:     boolean
  page:        number
  totalPages:  number
  onPageChange:(p: number) => void
  onView:      (u: UserData) => void
  onReset:     (id: string, name: string) => void
  onToggle:    (id: string) => void
}

const COLS = [
  { key: 'name',      label: 'Usuario' },
  { key: 'dni',       label: 'DNI',          width: '100px' },
  { key: 'position',  label: 'Cargo' },
  { key: 'role',      label: 'Rol',          width: '120px' },
  { key: 'status',    label: 'Estado',       width: '90px'  },
  { key: 'lastLogin', label: 'Último acceso',width: '120px' },
  { key: 'actions',   label: '',             width: '110px' },
]

const UserTable = ({ users, loading, page, totalPages, onPageChange, onView, onReset, onToggle }: Props) => {
  if (loading) return <SkeletonTable rows={8} cols={7} />

  if (!users.length) return (
    <EmptyState icon={UserCog} title="Sin usuarios" description="No hay usuarios que coincidan" />
  )

  return (
    <div className="flex flex-col gap-4">
      <div className="card overflow-hidden p-0">
        <Table>
          <TableHeader columns={COLS} />
          <TableBody>
            {users.map((u) => (
              <UserTableRow key={u.id} user={u} onView={onView} onReset={onReset} onToggle={onToggle} />
            ))}
          </TableBody>
        </Table>
      </div>
      <Pagination currentPage={page} totalPages={totalPages} onPageChange={onPageChange} />
    </div>
  )
}

export default UserTable