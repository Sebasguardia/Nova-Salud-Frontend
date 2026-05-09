import ConfirmModal from '@/components/ui/ConfirmModal'

interface Props {
  product: { id: string; name: string } | null
  onConfirm: () => void
  onClose:   () => void
  loading:   boolean
}

const DeleteProductModal = ({ product, onConfirm, onClose, loading }: Props) => (
  <ConfirmModal
    isOpen={!!product}
    onClose={onClose}
    onConfirm={onConfirm}
    title="Eliminar producto"
    message={`¿Estás seguro de eliminar "${product?.name}"? Esta acción no se puede deshacer.`}
    confirmLabel="Eliminar"
    danger
    loading={loading}
  />
)

export default DeleteProductModal