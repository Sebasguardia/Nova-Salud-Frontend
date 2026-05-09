import ConfirmModal from '@/components/ui/ConfirmModal'

interface Props {
  target:    { id: string; name: string } | null
  onConfirm: () => void
  onClose:   () => void
  loading:   boolean
}

const ResetPasswordModal = ({ target, onConfirm, onClose, loading }: Props) => (
  <ConfirmModal
    isOpen={!!target}
    onClose={onClose}
    onConfirm={onConfirm}
    title="Restablecer contraseña"
    message={`Se restablecerá la contraseña de "${target?.name}" a su DNI. El usuario deberá cambiarla en su próximo ingreso.`}
    confirmLabel="Restablecer"
    loading={loading}
  />
)

export default ResetPasswordModal