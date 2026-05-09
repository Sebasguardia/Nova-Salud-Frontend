import { Plus }     from 'lucide-react'
import PageHeader   from '@/components/layout/PageHeader'
import Button       from '@/components/ui/Button'

interface Props {
  total: number
  onNew: () => void
}

const UsersHeader = ({ total, onNew }: Props) => (
  <PageHeader
    title="Usuarios"
    description={`${total} usuario${total !== 1 ? 's' : ''} registrado${total !== 1 ? 's' : ''}`}
    actions={
      <Button size="sm" icon={Plus} onClick={onNew}>
        Nuevo usuario
      </Button>
    }
  />
)

export default UsersHeader