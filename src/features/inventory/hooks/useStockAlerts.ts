import { useState, useEffect } from 'react'
import { inventoryService } from '../services/inventory.service'
import type { Product } from '../types/inventory.types'

export const useStockAlerts = () => {
  const [alerts,  setAlerts]  = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await inventoryService.getAlerts()
        setAlerts(data)
      } catch {
        setAlerts([])
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  return { alerts, loading }
}