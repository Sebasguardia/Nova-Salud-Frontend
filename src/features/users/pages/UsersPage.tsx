import { useState }    from 'react'
import { isAxiosError } from 'axios'
import toast           from 'react-hot-toast'
import PageWrapper     from '@/components/layout/PageWrapper'
import Modal           from '@/components/ui/Modal'
import Select          from '@/components/ui/Select'
import UsersHeader     from '../components/UsersHeader'
import UserTable       from '../components/UserTable'
import UserForm        from '../components/UserForm'
import UserDetailDrawer from '../components/UserDetailDrawer'
import ResetPasswordModal from '../components/ResetPasswordModal'
import DeleteUserModal    from '../components/DeleteUserModal'
import { useUsers }       from '../hooks/useUsers'
import { useResetPassword } from '../hooks/useResetPassword'
import { usersService }   from '../services/users.service'
import { ROLE_OPTIONS }   from '../constants/users.constants'
import type { UserData } from '../types/users.types'

const UsersPage = () => {
  const [formOpen,   setFormOpen]   = useState(false)
  const [viewUser,   setViewUser]   = useState<UserData | null>(null)
  const [deleteUser, setDeleteUser] = useState<{ id: string; name: string } | null>(null)
  const [deleting,   setDeleting]   = useState(false)

  const { users, loading, filters, page, totalPages, total, setFilters, setPage, refetch } = useUsers()

  const {
    targetUser: resetTarget, open: openReset,
    close: closeReset, reset, loading: resetting,
  } = useResetPassword(refetch)

  const handleToggle = async (id: string) => {
    try {
      await usersService.toggleActive(id)
      toast.success('Estado actualizado')
      refetch()
    } catch (err) {
      toast.error(isAxiosError(err) ? (err.response?.data?.message ?? 'Error') : 'Error')
    }
  }

  const handleDelete = async () => {
    if (!deleteUser) return
    try {
      setDeleting(true)
      await usersService.deactivate(deleteUser.id)
      toast.success('Usuario desactivado')
      setDeleteUser(null)
      refetch()
    } catch { toast.error('Error al desactivar') }
    finally  { setDeleting(false) }
  }

  return (
    <PageWrapper>
      <UsersHeader total={total} onNew={() => setFormOpen(true)} />

      {/* Filtros */}
      <div className="flex gap-3 mb-4 flex-wrap">
        <Select
          options={ROLE_OPTIONS}
          value={filters.role ?? ''}
          onChange={(e) => setFilters({ role: e.target.value as any })}
          className="w-44"
        />
      </div>

      <UserTable
        users={users}
        loading={loading}
        page={page}
        totalPages={totalPages}
        onPageChange={setPage}
        onView={setViewUser}
        onReset={openReset}
        onToggle={handleToggle}
      />

      {/* Modal crear/editar */}
      <Modal
        isOpen={formOpen}
        onClose={() => setFormOpen(false)}
        title="Nuevo usuario"
        size="md"
      >
        <UserForm
          onSuccess={() => { setFormOpen(false); refetch() }}
          onCancel={() => setFormOpen(false)}
        />
      </Modal>

      {/* Drawer detalle */}
      <UserDetailDrawer
        user={viewUser}
        onClose={() => setViewUser(null)}
        onRefresh={refetch}
      />

      {/* Modales */}
      <ResetPasswordModal target={resetTarget} onConfirm={reset} onClose={closeReset} loading={resetting} />
      <DeleteUserModal    user={deleteUser}     onConfirm={handleDelete} onClose={() => setDeleteUser(null)} loading={deleting} />
    </PageWrapper>
  )
}

export default UsersPage