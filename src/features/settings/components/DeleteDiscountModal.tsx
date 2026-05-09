import ConfirmModal from '@/components/ui/ConfirmModal'

interface Props {
  isOpen:    boolean
  onConfirm: () => void
  onClose:   () => void
}

const DeleteDiscountModal = ({ isOpen, onConfirm, onClose }: Props) => (
  <ConfirmModal
    isOpen={isOpen}
    onClose={onClose}
    onConfirm={onConfirm}
    title="Eliminar regla"
    message="¿Estás seguro de eliminar esta regla de descuento? Esta acción no se puede deshacer."
    confirmLabel="Eliminar"
    danger
  />
)

export default DeleteDiscountModal