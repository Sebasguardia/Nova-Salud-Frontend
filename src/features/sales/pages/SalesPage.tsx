import { useNavigate } from 'react-router-dom'
import { History }      from 'lucide-react'
import PageWrapper      from '@/components/layout/PageWrapper'
import PageHeader       from '@/components/layout/PageHeader'
import Button           from '@/components/ui/Button'
import { ROUTES }       from '@/constants/routes'
import SalesPanel       from '../components/SalesPanel'

const SalesPage = () => {
  const navigate = useNavigate()

  return (
    <PageWrapper>
      <PageHeader
        title="Nueva venta"
        description="Registra una venta al mostrador"
        actions={
          <Button
            variant="secondary"
            icon={History}
            onClick={() => navigate(ROUTES.SALES_HISTORY)}
          >
            Ver historial
          </Button>
        }
      />
      <div className="card p-5 min-h-[600px] flex flex-col">
        <SalesPanel />
      </div>
    </PageWrapper>
  )
}

export default SalesPage