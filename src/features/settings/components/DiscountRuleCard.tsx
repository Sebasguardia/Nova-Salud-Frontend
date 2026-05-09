import { Pencil, Trash2 }     from 'lucide-react'
import Badge     from '@/components/ui/Badge'
import IconButton from '@/components/ui/IconButton'
import { DISCOUNT_TYPE_LABELS } from '../constants/settings.constants'
import type { DiscountRule }    from '../types/settings.types'

interface Props {
  rule:     DiscountRule
  onEdit:   (r: DiscountRule) => void
  onDelete: (id: string) => void
}

const DiscountRuleCard = ({ rule, onEdit, onDelete }: Props) => (
  <div className="card p-4 flex items-center gap-4">
    <div className="flex-1 min-w-0">
      <div className="flex items-center gap-2 flex-wrap">
        <p className="text-sm font-medium text-light-text dark:text-dark-text">{rule.name}</p>
        <Badge variant={rule.isActive ? 'success' : 'neutral'} size="sm">
          {rule.isActive ? 'Activa' : 'Inactiva'}
        </Badge>
      </div>
      <p className="text-xs text-light-muted dark:text-dark-muted mt-0.5">
        {DISCOUNT_TYPE_LABELS[rule.type] ?? rule.type} ·{' '}
        {rule.type === 'FIXED_AMOUNT'
          ? `S/. ${Number(rule.value).toFixed(2)}`
          : `${Number(rule.value)}%`}
        {rule.priority > 0 && ` · Prioridad: ${rule.priority}`}
      </p>
    </div>
    <div className="flex items-center gap-1 flex-shrink-0">
      <IconButton icon={Pencil} size="sm" tooltip="Editar"    onClick={() => onEdit(rule)} />
      <IconButton icon={Trash2} size="sm" tooltip="Eliminar"  onClick={() => onDelete(rule.id)} />
    </div>
  </div>
)

export default DiscountRuleCard