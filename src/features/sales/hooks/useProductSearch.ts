import { useState, useEffect } from 'react'
import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import { useDebounce } from '@/hooks/useDebounce'
import type { CartItemUI } from '../types/sales.types'

export const useProductSearch = () => {
  const [query,     setQuery]     = useState('')
  const [results,   setResults]   = useState<CartItemUI[]>([])
  const [searching, setSearching] = useState(false)
  const debounced = useDebounce(query, 300)

  useEffect(() => {
    if (debounced.length < 2) { setResults([]); return }

    const search = async () => {
      try {
        setSearching(true)
        const res = await apiClient.get(
          `${ENDPOINTS.PRODUCTS.BASE}?search=${encodeURIComponent(debounced)}&limit=8`,
        )
        const products = (res.data.data ?? []).map((p: any) => ({
          productId:      p.id,
          commercialName: p.commercialName,
          sku:            p.sku,
          salePrice:      Number(p.salePrice),
          currentStock:   p.currentStock,
          quantity:       1,
        }))
        setResults(products)
      } catch {
        setResults([])
      } finally {
        setSearching(false)
      }
    }

    search()
  }, [debounced])

  const clearSearch = () => { setQuery(''); setResults([]) }

  return { query, setQuery, results, searching, clearSearch }
}