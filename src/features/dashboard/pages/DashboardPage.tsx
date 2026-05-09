import PageWrapper from '@/components/layout/PageWrapper'
import { useBentoAnimation } from '../hooks/useBentoAnimation'
import { useDashboardStats } from '../hooks/useDashboardStats'
import { useDashboardData }  from '../hooks/useDashboardData'

import WelcomeBanner       from '../components/WelcomeBanner'
import AlertsBanner        from '../components/AlertsBanner'
import QuickSalePanel      from '../components/QuickSalePanel'
import SalesStatsCard      from '../components/SalesStatsCard'
import RevenueChart        from '../components/RevenueChart'
import StockAlertsWidget   from '../components/StockAlertsWidget'
import TopProductsWidget   from '../components/TopProductsWidget'
import RecentSalesWidget   from '../components/RecentSalesWidget'

const DashboardPage = () => {
  const containerRef = useBentoAnimation()
  const { stats, loading: statsLoading } = useDashboardStats()
  const { chartData, alerts, loading: dataLoading } = useDashboardData()

  return (
    <PageWrapper>
      <div className="flex flex-col gap-5">

        {/* Welcome + fecha */}
        <WelcomeBanner />

        {/* Banner alertas críticas */}
        <AlertsBanner alerts={alerts} />

        {/* Bento Grid */}
        <div
          ref={containerRef}
          className="grid grid-cols-12 gap-5"
        >

          {/* ── FILA 1 ── */}

          {/* Venta rápida — 7 cols, 2 rows */}
          <div className="bento-cell card p-5 col-span-12 lg:col-span-7 lg:row-span-2 min-h-[420px] flex flex-col">
            <QuickSalePanel />
          </div>

          {/* Stats del día — 5 cols */}
          <div className="bento-cell card p-5 col-span-12 lg:col-span-5 min-h-[196px]">
            <SalesStatsCard stats={stats} loading={statsLoading} />
          </div>

          {/* Alertas de stock — 5 cols */}
          <div className="bento-cell card p-5 col-span-12 lg:col-span-5 min-h-[196px]">
            <StockAlertsWidget alerts={alerts} loading={dataLoading} />
          </div>

          {/* ── FILA 2 ── */}

          {/* Gráfico ingresos — 8 cols */}
          <div className="bento-cell card p-5 col-span-12 lg:col-span-8 min-h-[260px]">
            <RevenueChart data={chartData} loading={dataLoading} />
          </div>

          {/* Top productos — 4 cols */}
          <div className="bento-cell card p-5 col-span-12 lg:col-span-4 min-h-[260px]">
            <TopProductsWidget />
          </div>

          {/* ── FILA 3 ── */}

          {/* Ventas recientes — 12 cols */}
          <div className="bento-cell card p-5 col-span-12">
            <RecentSalesWidget />
          </div>

        </div>
      </div>
    </PageWrapper>
  )
}

export default DashboardPage