import { useNavigate } from 'react-router-dom'
import { ArrowLeft }   from 'lucide-react'
import Avatar    from '@/components/ui/Avatar'
import Badge     from '@/components/ui/Badge'
import Button    from '@/components/ui/Button'
import type { Client } from '../types/clients.types'

interface Props { client: Client }

const ClientDetailHeader = ({ client }: Props) => {
  const navigate = useNavigate()

  return (
    <div className="flex items-start gap-4">
      <Button
        variant="ghost"
        size="sm"
        icon={ArrowLeft}
        onClick={() => navigate('/clients')}
        className="mt-1"
      >
        Volver
      </Button>

      <Avatar name={client.name} size="lg" />

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2 flex-wrap">
          <h1 className="text-xl font-semibold text-light-text dark:text-dark-text font-display">
            {client.name}
          </h1>
          {client.pointsBalance > 0 && (
            <Badge variant="warning">⭐ {client.pointsBalance} pts</Badge>
          )}
        </div>
        <p className="text-sm text-light-muted dark:text-dark-muted mt-0.5">
          DNI: <span className="font-mono">{client.dni}</span>
          {client.phone && ` · ${client.phone}`}
          {client.email && ` · ${client.email}`}
        </p>
      </div>
    </div>
  )
}

export default ClientDetailHeader