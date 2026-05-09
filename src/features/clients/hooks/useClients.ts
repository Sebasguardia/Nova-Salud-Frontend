import { useState, useEffect, useCallback } from 'react'
import { clientsService } from '../services/clients.service'
import type { Client, ClientFilters } from '../types/clients.types'

export const useClients = () => {
  const [clients,    setClients]    = useState<Client[]>([])
  const [loading,    setLoading]    = useState(true)
  const [filters,    setFiltersState] = useState<ClientFilters>({ page: 1, limit: 20 })
  const [page,       setPage]       = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total,      setTotal]      = useState(0)

  const fetch = useCallback(async () => {
    try {
      setLoading(true)
      const res = await clientsService.getAll({ ...filters, page })
      setClients(res.data ?? [])
      setTotal(res.pagination?.total ?? 0)
      setTotalPages(res.pagination?.totalPages ?? 1)
    } catch {
      setClients([])
    } finally {
      setLoading(false)
    }
  }, [filters, page])

  useEffect(() => { fetch() }, [fetch])

  const setFilters = (f: Partial<ClientFilters>) => {
    setFiltersState((prev) => ({ ...prev, ...f }))
    setPage(1)
  }

  return { clients, loading, filters, page, totalPages, total, setFilters, setPage, refetch: fetch }
}