import { ShoppingBag }   from 'lucide-react'
import Pagination        from '@/components/ui/Pagination'
import SkeletonCard      from '@/components/feedback/SkeletonCard'
import EmptyState        from '@/components/feedback/EmptyState'
import PurchaseTimelineItem from './PurchaseTimelineItem'
import { useClientHistory } from '../hooks/useClientHistory'

interface Props { clientId: string }

const PurchaseTimeline = ({ clientId }: Props) => {
  const { history, loading, page, totalPages, total, setPage } = useClientHistory(clientId)

  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center justify-between">
        <p className="text-sm font-medium text-light-text dark:text-dark-text">
          Historial de compras
        </p>
        <span className="text-xs text-light-muted dark:text-dark-muted">
          {total} compra{total !== 1 ? 's' : ''}
        </span>
      </div>

      {loading ? (
        <SkeletonCard lines={4} />
      ) : history.length === 0 ? (
        <EmptyState
          icon={ShoppingBag}
          title="Sin compras"
          description="Este cliente aún no ha realizado compras"
          className="py-8"
        />
      ) : (
        <>
          <div className="flex flex-col">
            {history.map((purchase) => (
              <PurchaseTimelineItem key={purchase.id} purchase={purchase} />
            ))}
          </div>
          <Pagination
            currentPage={page}
            totalPages={totalPages}
            onPageChange={setPage}
          />
        </>
      )}
    </div>
  )
}

export default PurchaseTimeline