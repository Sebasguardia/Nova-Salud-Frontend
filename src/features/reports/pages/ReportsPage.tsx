import PageWrapper from '@/components/layout/PageWrapper'
import PageHeader  from '@/components/layout/PageHeader'
import { useState } from 'react'

import ReportPeriodSelector from '../components/ReportPeriodSelector'
import DateRangePicker      from '../components/DateRangePicker'
import ReportKPICards       from '../components/ReportKPICards'
import SalesAreaChart       from '../components/SalesAreaChart'
import TopProductsBarChart  from '../components/TopProductsBarChart'
import InventoryDonutChart  from '../components/InventoryDonutChart'
import ClientRankingTable   from '../components/ClientRankingTable'
import PointsSummaryCard    from '../components/PointsSummaryCard'
import ExportButton         from '../components/ExportButton'
import ReportsLayout        from '../components/ReportsLayout'
import ChartLegend          from '../components/ChartLegend'

import { useReports }       from '../hooks/useReports'
import { useReportFilters } from '../hooks/useReportFilters'
import { useChartColors }   from '../hooks/useChartData'
import type { PeriodType }  from '../types/reports.types'

const ReportsPage = () => {
  const { filters, setPeriod, setDateRange } = useReportFilters()
  const {
    salesData, topProducts, inventory,
    topClients, pointsSummary, loading,
  } = useReports(filters)
  const colors = useChartColors()

  return (
    <PageWrapper>
      <PageHeader
        title="Reportes"
        description="Análisis y estadísticas del negocio"
        actions={<ExportButton filters={filters} />}
      />

      <div className="flex flex-col gap-6">
        {/* Controles de período */}
        <div className="flex flex-col sm:flex-row gap-3 items-start sm:items-center">
          <ReportPeriodSelector
            active={filters.period ?? 'month'}
            onChange={(p: PeriodType) => setPeriod(p)}
          />
          {filters.period === 'custom' && (
            <DateRangePicker onApply={setDateRange} />
          )}
        </div>

        {/* KPIs */}
        <ReportKPICards data={salesData} loading={loading} />

        {/* Gráficos */}
        <ReportsLayout sections={[
          {
            title: 'Evolución de ventas e ingresos',
            span:  'full',
            children: (
              <>
                <ChartLegend items={[
                  { color: colors.revenue, label: 'Ingresos (S/.)' },
                  { color: colors.sales,   label: 'N° Ventas' },
                ]} />
                <SalesAreaChart data={salesData} loading={loading} />
              </>
            ),
          },
          {
            title:    'Productos más vendidos',
            children: <TopProductsBarChart data={topProducts} loading={loading} />,
          },
          {
            title:    'Estado del inventario',
            children: <InventoryDonutChart data={inventory} loading={loading} />,
          },
          {
            title:    'Ranking de clientes',
            span:     'full',
            children: <ClientRankingTable clients={topClients} loading={loading} />,
          },
          {
            title:    'Resumen de puntos',
            span:     'full',
            children: <PointsSummaryCard data={pointsSummary} loading={loading} />,
          },
        ]} />
      </div>
    </PageWrapper>
  )
}

export default ReportsPage