import { X } from 'lucide-react'
import Button         from '@/components/ui/Button'
import ClientSearchBar from './ClientSearchBar'

interface Props {
  search:      string
  onSearch:    (v: string) => void
  onClear:     () => void
}

const ClientFilters = ({ search, onSearch, onClear }: Props) => (
  <div className="flex items-center gap-3 flex-wrap">
    <ClientSearchBar value={search} onChange={onSearch} />
    {search && (
      <Button variant="ghost" size="sm" icon={X} onClick={onClear}>
        Limpiar
      </Button>
    )}
  </div>
)

export default ClientFilters