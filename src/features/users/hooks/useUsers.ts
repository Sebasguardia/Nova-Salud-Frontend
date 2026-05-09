import { useState, useEffect, useCallback } from 'react'
import { usersService } from '../services/users.service'
import type { UserData, UserFilters } from '../types/users.types'

export const useUsers = () => {
  const [users,      setUsers]      = useState<UserData[]>([])
  const [loading,    setLoading]    = useState(true)
  const [filters,    setFiltersState] = useState<UserFilters>({ page: 1, limit: 20 })
  const [page,       setPage]       = useState(1)
  const [totalPages, setTotalPages] = useState(1)
  const [total,      setTotal]      = useState(0)

  const fetch = useCallback(async () => {
    try {
      setLoading(true)
      const res = await usersService.getAll({ ...filters, page })
      setUsers(res.data ?? [])
      setTotal(res.pagination?.total ?? 0)
      setTotalPages(res.pagination?.totalPages ?? 1)
    } catch { setUsers([]) }
    finally  { setLoading(false) }
  }, [filters, page])

  useEffect(() => { fetch() }, [fetch])

  const setFilters = (f: Partial<UserFilters>) => {
    setFiltersState((p) => ({ ...p, ...f }))
    setPage(1)
  }

  return { users, loading, filters, page, totalPages, total, setFilters, setPage, refetch: fetch }
}