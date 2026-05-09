import { useState } from 'react'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { reportsService } from '../services/reports.service'
import { downloadBlob }   from '@/utils/download.utils'
import type { ReportFilters } from '../types/reports.types'

export const useExportReport = () => {
  const [exporting, setExporting] = useState(false)

  const exportCsv = async (filters: ReportFilters) => {
    try {
      setExporting(true)
      const blob = await reportsService.exportCsv(filters)
      const date = new Date().toISOString().split('T')[0]
      downloadBlob(blob, `reporte_ventas_${date}.csv`)
      toast.success('Reporte exportado correctamente')
    } catch (err) {
      const msg = isAxiosError(err)
        ? 'Error al exportar el reporte'
        : 'Error desconocido'
      toast.error(msg)
    } finally {
      setExporting(false)
    }
  }

  return { exportCsv, exporting }
}