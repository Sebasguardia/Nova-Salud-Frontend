import ConfirmModal from '@/components/ui/ConfirmModal'

interface Props {
  user:      { id: string; name: string } | null
  onConfirm: () => void
  onClose:   () => void
  loading:   boolean
}

const DeleteUserModal = ({ user, onConfirm, onClose, loading }: Props) => (
  <ConfirmModal
    isOpen={!!user}
    onClose={onClose}
    onConfirm={onConfirm}
    title="Desactivar usuario"
    message={`¿Estás seguro de desactivar a "${user?.name}"? No podrá ingresar al sistema.`}
    confirmLabel="Desactivar"
    danger
    loading={loading}
  />
)

export default DeleteUserModal