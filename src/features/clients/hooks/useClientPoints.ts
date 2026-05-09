import { useState, useEffect } from 'react'
import { clientsService } from '../services/clients.service'
import type { ClientPoints } from '../types/clients.types'

export const useClientPoints = (clientId: string | undefined) => {
  const [points,  setPoints]  = useState<ClientPoints | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (!clientId) return
    const fetch = async () => {
      try {
        setLoading(true)
        const data = await clientsService.getPoints(clientId)
        setPoints(data)
      } catch {
        setPoints(null)
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [clientId])

  return { points, loading }
}