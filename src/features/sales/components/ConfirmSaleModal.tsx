import { useState } from 'react'
import { CheckCircle } from 'lucide-react'
import Modal    from '@/components/ui/Modal'
import Button   from '@/components/ui/Button'
import Textarea from '@/components/ui/Textarea'
import { useCart } from '../hooks/useCart'
import { formatAmount } from '@/utils/formatCurrency'

interface Props {
  isOpen:    boolean
  onClose:   () => void
  onConfirm: (notes?: string) => void
  loading:   boolean
}

const ConfirmSaleModal = ({ isOpen, onClose, onConfirm, loading }: Props) => {
  const [notes, setNotes] = useState('')
  const { total, items, client } = useCart()

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Confirmar venta" size="sm">
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-2 p-3 rounded-xl bg-black/3 dark:bg-white/3">
          <div className="flex justify-between text-sm">
            <span className="text-light-muted dark:text-dark-muted">Productos</span>
            <span className="font-medium text-light-text dark:text-dark-text">
              {items.reduce((s, i) => s + i.quantity, 0)} ítems
            </span>
          </div>
          {client && (
            <div className="flex justify-between text-sm">
              <span className="text-light-muted dark:text-dark-muted">Cliente</span>
              <span className="font-medium text-light-text dark:text-dark-text">{client.name}</span>
            </div>
          )}
          <div className="flex justify-between text-sm border-t border-black/8 dark:border-white/8 pt-2 mt-1">
            <span className="font-semibold text-light-text dark:text-dark-text">Total</span>
            <span className="font-bold text-amber-main dark:text-amber-gold tabular-nums">
              {formatAmount(total)}
            </span>
          </div>
        </div>

        <Textarea
          label="Notas (opcional)"
          placeholder="Observaciones de la venta..."
          rows={2}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
        />

        <div className="flex gap-2">
          <Button variant="secondary" fullWidth onClick={onClose} disabled={loading}>
            Cancelar
          </Button>
          <Button
            fullWidth
            loading={loading}
            icon={loading ? undefined : CheckCircle}
            onClick={() => onConfirm(notes || undefined)}
          >
            Confirmar
          </Button>
        </div>
      </div>
    </Modal>
  )
}

export default ConfirmSaleModal