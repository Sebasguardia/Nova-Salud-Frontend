import { useState } from 'react'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { useCartStore }  from '../stores/cart.store'
import { salesService }  from '../services/sales.service'
import type { SaleDetail } from '../types/sales.types'

export const useSale = () => {
  const [loading,      setLoading]      = useState(false)
  const [lastSale,     setLastSale]     = useState<SaleDetail | null>(null)
  const [showReceipt,  setShowReceipt]  = useState(false)
  const { items, client, pointsToUse, clearCart } = useCartStore()

  const confirmSale = async (notes?: string) => {
    if (items.length === 0) return
    try {
      setLoading(true)
      const payload = {
        clientDni:   client?.dni,
        clientName:  client?.name,
        clientPhone: client?.phone,
        pointsToUse: pointsToUse || 0,
        notes,
        items: items.map((i) => ({ productId: i.productId, quantity: i.quantity })),
      }
      const sale = await salesService.create(payload)
      setLastSale(sale)
      setShowReceipt(true)
      clearCart()
      toast.success(`Venta ${sale.saleNumber} registrada`)
    } catch (err) {
      const msg = isAxiosError(err)
        ? (err.response?.data?.message ?? 'Error al registrar la venta')
        : 'Error al registrar la venta'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return { loading, lastSale, showReceipt, setShowReceipt, confirmSale }
}