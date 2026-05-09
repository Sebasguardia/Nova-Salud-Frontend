import { Search } from 'lucide-react'
import Input from '@/components/ui/Input'

interface Props {
  value:    string
  onChange: (v: string) => void
}

const ClientSearchBar = ({ value, onChange }: Props) => (
  <div className="max-w-xs">
    <Input
      placeholder="Buscar por nombre o DNI..."
      icon={Search}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  </div>
)

export default ClientSearchBar