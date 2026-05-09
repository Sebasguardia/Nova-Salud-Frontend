import { useState } from 'react'
import { Search } from 'lucide-react'
import Input       from '@/components/ui/Input'
import Button      from '@/components/ui/Button'
import ClientBadge from './ClientBadge'
import { useClientSearch } from '../hooks/useClientSearch'

const ClientSearchInput = () => {
  const [dni, setDni] = useState('')
  const { client, searching, searchByDni, clearClient } = useClientSearch()

  const handleSearch = () => {
    if (dni.length >= 8) searchByDni(dni)
  }

  if (client) return <ClientBadge client={client} onRemove={() => { clearClient(); setDni('') }} />

  return (
    <div className="flex gap-2">
      <Input
        placeholder="DNI del cliente (opcional)"
        value={dni}
        onChange={(e) => setDni(e.target.value.replace(/\D/g, '').slice(0, 8))}
        onKeyDown={(e) => e.key === 'Enter' && handleSearch()}
        icon={Search}
        className="flex-1"
      />
      <Button
        variant="secondary"
        size="sm"
        loading={searching}
        onClick={handleSearch}
        disabled={dni.length < 8}
        className="flex-shrink-0"
      >
        Buscar
      </Button>
    </div>
  )
}

export default ClientSearchInput