import { useDebounce }    from '@/hooks/useDebounce'
import PageWrapper  from '@/components/layout/PageWrapper'
import PageHeader   from '@/components/layout/PageHeader'
import ClientFilters from '../components/ClientFilters'
import ClientTable   from '../components/ClientTable'
import { useClients } from '../hooks/useClients'

const ClientsPage = () => {
  const {
    clients, loading, filters,
    page, totalPages, total,
    setFilters, setPage,
  } = useClients()

  const search = filters.search ?? ''

  return (
    <PageWrapper>
      <PageHeader
        title="Clientes"
        description={`${total} cliente${total !== 1 ? 's' : ''} registrado${total !== 1 ? 's' : ''}`}
      />

      <div className="flex flex-col gap-4">
        <ClientFilters
          search={search}
          onSearch={(v) => setFilters({ search: v })}
          onClear={() => setFilters({ search: '' })}
        />

        <ClientTable
          clients={clients}
          loading={loading}
          page={page}
          totalPages={totalPages}
          onPageChange={setPage}
        />
      </div>
    </PageWrapper>
  )
}

export default ClientsPage