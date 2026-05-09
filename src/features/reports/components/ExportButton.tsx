import { Download } from 'lucide-react'
import Button from '@/components/ui/Button'
import { useExportReport } from '../hooks/useExportReport'
import type { ReportFilters } from '../types/reports.types'

interface Props { filters: ReportFilters }

const ExportButton = ({ filters }: Props) => {
  const { exportCsv, exporting } = useExportReport()

  return (
    <Button
      variant="secondary"
      size="sm"
      icon={Download}
      loading={exporting}
      onClick={() => exportCsv(filters)}
    >
      Exportar CSV
    </Button>
  )
}

export default ExportButton