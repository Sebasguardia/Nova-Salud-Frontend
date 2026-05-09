import { useState, useEffect, useCallback } from 'react'
import { clientsService } from '../services/clients.service'
import type { ClientHistory } from '../types/clients.types'

export const useClientHistory = (clientId: string | undefined) => {
  const [history,    setHistory]    = useState<ClientHistory[]>([])
  const [loading,    setLoading]    = useState(true)
  const [page,       setPage]       = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total,      setTotal]      = useState(0)

  const fetch = useCallback(async () => {
    if (!clientId) return
    try {
      setLoading(true)
      const res = await clientsService.getHistory(clientId, page)
      setHistory(res.data ?? [])
      setTotal(res.pagination?.total ?? 0)
      setTotalPages(res.pagination?.totalPages ?? 1)
    } catch {
      setHistory([])
    } finally {
      setLoading(false)
    }
  }, [clientId, page])

  useEffect(() => { fetch() }, [fetch])

  return { history, loading, page, totalPages, total, setPage }
}