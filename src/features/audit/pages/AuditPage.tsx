import { useState }  from 'react'
import PageWrapper   from '@/components/layout/PageWrapper'
import PageHeader    from '@/components/layout/PageHeader'
import AuditFilters  from '../components/AuditFilters'
import AuditTable    from '../components/AuditTable'
import AuditDetailModal from '../components/AuditDetailModal'
import { useAuditLog }     from '../hooks/useAuditLog'
import { useAuditFilters } from '../hooks/useAuditFilters'

const AuditPage = () => {
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const { filters, setFilters, clearFilters } = useAuditFilters()
  const { logs, loading, page, totalPages, total, setPage } = useAuditLog(filters)

  return (
    <PageWrapper>
      <PageHeader
        title="Auditoría"
        description={`${total} registro${total !== 1 ? 's' : ''} en el sistema`}
      />
      <div className="flex flex-col gap-4">
        <AuditFilters filters={filters} onChange={setFilters} onClear={clearFilters} />
        <AuditTable
          logs={logs}
          loading={loading}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
          onView={setSelectedId}
        />
      </div>
      <AuditDetailModal logId={selectedId} onClose={() => setSelectedId(null)} />
    </PageWrapper>
  )
}

export default AuditPage