import { useState, useEffect, useCallback } from 'react'
import { inventoryService } from '../services/inventory.service'
import { useInventoryStore } from '../stores/inventory.store'

export const useProducts = () => {
  const [loading, setLoading] = useState(false)
  const [error,   setError]   = useState<string | null>(null)
  const { filters, page, setProducts } = useInventoryStore()

  const fetch = useCallback(async () => {
    try {
      setLoading(true)
      setError(null)
      const res = await inventoryService.getAll({ ...filters, page })
      setProducts(res.data, res.pagination.total, res.pagination.totalPages)
    } catch {
      setError('Error al cargar los productos')
    } finally {
      setLoading(false)
    }
  }, [filters, page, setProducts])

  useEffect(() => { fetch() }, [fetch])

  return { loading, error, refetch: fetch }
}