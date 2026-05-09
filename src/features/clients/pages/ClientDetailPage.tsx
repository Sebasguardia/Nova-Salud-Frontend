import { useParams, useNavigate } from 'react-router-dom'
import { ArrowLeft }              from 'lucide-react'
import PageWrapper  from '@/components/layout/PageWrapper'
import Button       from '@/components/ui/Button'
import Tabs         from '@/components/ui/Tabs'
import TabPanel     from '@/components/ui/TabPanel'
import SkeletonCard from '@/components/feedback/SkeletonCard'
import { useState } from 'react'

import ClientDetailHeader from '../components/ClientDetailHeader'
import ClientStatsRow     from '../components/ClientStatsRow'
import LoyaltyPointsCard  from '../components/LoyaltyPointsCard'
import PurchaseTimeline   from '../components/PurchaseTimeline'
import PointsHistoryTable from '../components/PointsHistoryTable'
import { useClientDetail } from '../hooks/useClientDetail'
import { useClientHistory } from '../hooks/useClientHistory'

const TABS = [
  { key: 'history', label: 'Historial de compras' },
  { key: 'points',  label: 'Puntos y fidelización' },
]

const ClientDetailPage = () => {
  const { id }          = useParams<{ id: string }>()
  const navigate        = useNavigate()
  const [activeTab, setActiveTab] = useState('history')

  const { client, loading, error } = useClientDetail(id)
  const { history }                = useClientHistory(id)

  if (loading) return (
    <PageWrapper>
      <SkeletonCard lines={5} />
    </PageWrapper>
  )

  if (error || !client) return (
    <PageWrapper>
      <div className="flex flex-col items-center gap-3 py-16">
        <p className="text-sm text-danger-main dark:text-red-400">
          {error ?? 'Cliente no encontrado'}
        </p>
        <Button variant="secondary" icon={ArrowLeft} onClick={() => navigate('/clients')}>
          Volver a clientes
        </Button>
      </div>
    </PageWrapper>
  )

  return (
    <PageWrapper>
      <div className="flex flex-col gap-5">
        {/* Header con avatar y datos */}
        <ClientDetailHeader client={client} />

        {/* Stats rápidas */}
        <ClientStatsRow client={client} />

        {/* Tabs */}
        <Tabs tabs={TABS} active={activeTab} onChange={setActiveTab} />

        {/* Tab: Historial */}
        <TabPanel activeKey={activeTab} tabKey="history">
          <PurchaseTimeline clientId={client.id} />
        </TabPanel>

        {/* Tab: Puntos */}
        <TabPanel activeKey={activeTab} tabKey="points">
          <div className="flex flex-col gap-4">
            <LoyaltyPointsCard clientId={client.id} />
            {history.length > 0 && (
              <div className="flex flex-col gap-2">
                <p className="text-sm font-medium text-light-text dark:text-dark-text">
                  Transacciones de puntos
                </p>
                <PointsHistoryTable history={history} />
              </div>
            )}
          </div>
        </TabPanel>
      </div>
    </PageWrapper>
  )
}

export default ClientDetailPage