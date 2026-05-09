import { useState } from 'react'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'

export const useReceiptDownload = () => {
  const [loading, setLoading] = useState<string | null>(null)

  const download = async (saleId: string, saleNumber: string) => {
    try {
      setLoading(saleId)
      const res = await apiClient.get(ENDPOINTS.SALES.RECEIPT(saleId), {
        responseType: 'blob',
      })
      const url  = URL.createObjectURL(new Blob([res.data], { type: 'application/pdf' }))
      const link = document.createElement('a')
      link.href     = url
      link.download = `comprobante_${saleNumber}.pdf`
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      URL.revokeObjectURL(url)
    } catch (err) {
      const msg = isAxiosError(err)
        ? 'Error al descargar el comprobante'
        : 'Error desconocido'
      toast.error(msg)
    } finally {
      setLoading(null)
    }
  }

  return { download, loading }
}