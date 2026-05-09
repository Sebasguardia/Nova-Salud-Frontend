import { useState } from 'react'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { inventoryService } from '../services/inventory.service'

export const useDeleteProduct = (onSuccess?: () => void) => {
  const [loading,     setLoading]     = useState(false)
  const [productToDelete, setProductToDelete] = useState<{ id: string; name: string } | null>(null)

  const confirmDelete = (id: string, name: string) => setProductToDelete({ id, name })
  const cancelDelete  = () => setProductToDelete(null)

  const deleteProduct = async () => {
    if (!productToDelete) return
    try {
      setLoading(true)
      await inventoryService.remove(productToDelete.id)
      toast.success('Producto eliminado')
      setProductToDelete(null)
      onSuccess?.()
    } catch (err) {
      const msg = isAxiosError(err)
        ? (err.response?.data?.message ?? 'Error al eliminar')
        : 'Error al eliminar'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return { productToDelete, confirmDelete, cancelDelete, deleteProduct, loading }
}