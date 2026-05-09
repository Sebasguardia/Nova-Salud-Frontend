import { useState } from 'react'
import type { ReportFilters, PeriodType } from '../types/reports.types'

export const useReportFilters = () => {
  const [filters, setFiltersState] = useState<ReportFilters>({ period: 'month' })

  const setPeriod = (period: PeriodType) => {
    setFiltersState({ period, startDate: undefined, endDate: undefined })
  }

  const setDateRange = (startDate: string, endDate: string) => {
    setFiltersState({ period: 'custom', startDate, endDate })
  }

  const setFilters = (f: Partial<ReportFilters>) =>
    setFiltersState((prev) => ({ ...prev, ...f }))

  return { filters, setPeriod, setDateRange, setFilters }
}