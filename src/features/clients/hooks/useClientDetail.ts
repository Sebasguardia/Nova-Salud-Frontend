import { useState, useEffect } from 'react'
import { clientsService } from '../services/clients.service'
import type { Client } from '../types/clients.types'

export const useClientDetail = (id: string | undefined) => {
  const [client,  setClient]  = useState<Client | null>(null)
  const [loading, setLoading] = useState(true)
  const [error,   setError]   = useState<string | null>(null)

  useEffect(() => {
    if (!id) return
    const fetch = async () => {
      try {
        setLoading(true)
        const data = await clientsService.getById(id)
        setClient(data)
      } catch {
        setError('No se pudo cargar el cliente')
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [id])

  return { client, loading, error }
}