import { useState, useEffect, useCallback } from 'react'
import { auditService } from '../services/audit.service'
import type { AuditEntry, AuditFilters } from '../types/audit.types'

export const useAuditLog = (filters: AuditFilters) => {
  const [logs,       setLogs]       = useState<AuditEntry[]>([])
  const [loading,    setLoading]    = useState(true)
  const [page,       setPage]       = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total,      setTotal]      = useState(0)

  const fetch = useCallback(async () => {
    try {
      setLoading(true)
      const res = await auditService.getAll({ ...filters, page })
      setLogs(res.data ?? [])
      setTotal(res.pagination?.total ?? 0)
      setTotalPages(res.pagination?.totalPages ?? 1)
    } catch {
      setLogs([])
    } finally {
      setLoading(false)
    }
  }, [filters, page])

  useEffect(() => { fetch() }, [fetch])

  return { logs, loading, page, totalPages, total, setPage, refetch: fetch }
}