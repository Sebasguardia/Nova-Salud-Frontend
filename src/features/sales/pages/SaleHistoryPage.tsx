import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus }        from 'lucide-react'
import PageWrapper      from '@/components/layout/PageWrapper'
import PageHeader       from '@/components/layout/PageHeader'
import Button           from '@/components/ui/Button'
import { ROUTES }       from '@/constants/routes'
import SaleHistoryFilters from '../components/SaleHistoryFilters'
import SaleHistoryTable   from '../components/SaleHistoryTable'
import SaleDetailModal    from '../components/SaleDetailModal'
import { useSaleHistory } from '../hooks/useSaleHistory'
import type { SaleDetail } from '../types/sales.types'

const SaleHistoryPage = () => {
  const navigate = useNavigate()
  const [selected, setSelected] = useState<SaleDetail | null>(null)
  const { total, loading } = useSaleHistory()

  return (
    <PageWrapper>
      <PageHeader
        title="Historial de ventas"
        description={`${total} venta${total !== 1 ? 's' : ''} registrada${total !== 1 ? 's' : ''}`}
        actions={
          <Button
            icon={Plus}
            onClick={() => navigate(ROUTES.SALES)}
          >
            Nueva venta
          </Button>
        }
      />
      <div className="flex flex-col gap-4">
        <SaleHistoryFilters />
        <SaleHistoryTable loading={loading} onView={setSelected} />
      </div>
      <SaleDetailModal sale={selected} onClose={() => setSelected(null)} />
    </PageWrapper>
  )
}

export default SaleHistoryPage