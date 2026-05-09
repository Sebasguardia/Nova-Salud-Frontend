import { useState }     from 'react'
import { Plus, Tag }    from 'lucide-react'
import Button           from '@/components/ui/Button'
import Modal            from '@/components/ui/Modal'
import EmptyState       from '@/components/feedback/EmptyState'
import SkeletonCard     from '@/components/feedback/SkeletonCard'
import DiscountRuleCard from './DiscountRuleCard'
import DiscountRuleForm from './DiscountRuleForm'
import DeleteDiscountModal from './DeleteDiscountModal'
import { useDiscountRules } from '../hooks/useDiscountRules'
import type { DiscountRule } from '../types/settings.types'

const DiscountRuleList = () => {
  const { rules, loading, refetch, deleteRule } = useDiscountRules()
  const [formOpen,    setFormOpen]    = useState(false)
  const [editRule,    setEditRule]    = useState<DiscountRule | null>(null)
  const [deleteId,    setDeleteId]    = useState<string | null>(null)

  const handleEdit = (r: DiscountRule) => { setEditRule(r); setFormOpen(true) }
  const handleClose = () => { setFormOpen(false); setEditRule(null) }

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-light-text dark:text-dark-text">
          Reglas de descuento ({rules.length})
        </p>
        <Button size="sm" icon={Plus} onClick={() => setFormOpen(true)}>
          Nueva regla
        </Button>
      </div>

      {loading ? (
        <SkeletonCard lines={2} />
      ) : rules.length === 0 ? (
        <EmptyState icon={Tag} title="Sin reglas" description="Crea reglas de descuento para aplicarlas en ventas" />
      ) : (
        <div className="flex flex-col gap-3">
          {rules.map((r) => (
            <DiscountRuleCard
              key={r.id}
              rule={r}
              onEdit={handleEdit}
              onDelete={setDeleteId}
            />
          ))}
        </div>
      )}

      <Modal isOpen={formOpen} onClose={handleClose} title={editRule ? 'Editar regla' : 'Nueva regla'} size="md">
        <DiscountRuleForm
          rule={editRule}
          onSuccess={() => { handleClose(); refetch() }}
          onCancel={handleClose}
        />
      </Modal>

      <DeleteDiscountModal
        isOpen={!!deleteId}
        onConfirm={() => { if (deleteId) { deleteRule(deleteId); setDeleteId(null) } }}
        onClose={() => setDeleteId(null)}
      />
    </div>
  )
}

export default DiscountRuleList