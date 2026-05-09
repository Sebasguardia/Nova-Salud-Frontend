import { useEffect, useCallback, useState } from 'react'
import { salesService }  from '../services/sales.service'
import { useSalesStore } from '../stores/sales.store'

export const useSaleHistory = () => {
  const [loading, setLoading] = useState(false)
  const { sales, filters, page, totalPages, total, setSales, setFilters, setPage } = useSalesStore()

  const fetch = useCallback(async () => {
    setLoading(true)
    try {
      const res = await salesService.getAll({ ...filters, page })
      setSales(res.data, res.pagination.total, res.pagination.totalPages)
    } catch { /* silenciar */ }
    finally { setLoading(false) }
  }, [filters, page, setSales])

  useEffect(() => { fetch() }, [fetch])

  return { sales, filters, page, totalPages, total, loading, setFilters, setPage, refetch: fetch }
}   