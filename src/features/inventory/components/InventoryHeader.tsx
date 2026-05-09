import { Plus, Download } from 'lucide-react'
import PageHeader from '@/components/layout/PageHeader'
import Button     from '@/components/ui/Button'
import { usePermission } from '@/hooks/usePermission'

interface Props {
  total:   number
  onNew:   () => void
}

const InventoryHeader = ({ total, onNew }: Props) => {
  const { canCreate } = usePermission('inventory')

  return (
    <PageHeader
      title="Inventario"
      description={`${total} producto${total !== 1 ? 's' : ''} registrado${total !== 1 ? 's' : ''}`}
      actions={
        canCreate ? (
          <Button icon={Plus} onClick={onNew} size="sm">
            Nuevo producto
          </Button>
        ) : undefined
      }
    />
  )
}

export default InventoryHeader