import { useState } from 'react'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import { useCartStore } from '../stores/cart.store'
import type { ClientInfo } from '../types/sales.types'

export const useClientSearch = () => {
  const [searching, setSearching] = useState(false)
  const { client, setClient } = useCartStore()

  const searchByDni = async (dni: string) => {
    if (dni.length < 8) return
    try {
      setSearching(true)
      const res = await apiClient.get(`${ENDPOINTS.CLIENTS.SEARCH}?dni=${dni}`)
      const data = res.data.data
      if (data) {
        setClient({
          id:            data.id,
          dni:           data.dni,
          name:          data.name,
          phone:         data.phone,
          pointsBalance: data.pointsBalance,
        })
      } else {
        setClient({ dni, name: `Cliente ${dni}` })
        toast('Cliente nuevo — se creará al confirmar la venta', { icon: 'ℹ️' })
      }
    } catch {
      setClient({ dni, name: `Cliente ${dni}` })
    } finally {
      setSearching(false)
    }
  }

  return { client, searching, searchByDni, clearClient: () => setClient(null) }
}