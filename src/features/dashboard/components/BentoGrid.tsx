import { useBentoAnimation } from '../hooks/useBentoAnimation'
import { useDashboardStats } from '../hooks/useDashboardStats'
import { useDashboardData }  from '../hooks/useDashboardData'

import BentoCell           from './BentoCell'
import WelcomeBanner       from './WelcomeBanner'
import AlertsBanner        from './AlertsBanner'
import SalesStatsCard      from './SalesStatsCard'
import RevenueChart        from './RevenueChart'
import StockAlertsWidget   from './StockAlertsWidget'
import TopProductsWidget   from './TopProductsWidget'

const BentoGrid = () => {
  const containerRef                    = useBentoAnimation()
  const { stats, loading: statsLoading } = useDashboardStats()
  const { chartData, alerts, loading: dataLoading } = useDashboardData()

  return (
    <div className="flex flex-col gap-4">
      {/* Welcome row */}
      <div className="flex items-center justify-between flex-wrap gap-3">
        <WelcomeBanner />
      </div>

      {/* Alerts banner */}
      <AlertsBanner alerts={alerts} />

      {/* Bento grid */}
      <div
        ref={containerRef}
        className="grid grid-cols-12 gap-5"
      >
        {/* Revenue chart — col 1-8, row 1 */}
        <BentoCell
          className="col-span-12 lg:col-span-8 min-h-[260px]"
        >
          <RevenueChart data={chartData} loading={dataLoading} />
        </BentoCell>

        {/* Stock alerts — col 9-12, row 1 */}
        <BentoCell className="col-span-12 lg:col-span-4 min-h-[260px]">
          <StockAlertsWidget alerts={alerts} loading={dataLoading} />
        </BentoCell>

        {/* Sales stats — col 1-5, row 2 */}
        <BentoCell className="col-span-12 lg:col-span-5">
          <SalesStatsCard stats={stats} loading={statsLoading} />
        </BentoCell>

        {/* Top products — col 6-12, row 2 */}
        <BentoCell className="col-span-12 lg:col-span-7">
          <TopProductsWidget />
        </BentoCell>
      </div>
    </div>
  )
}

export default BentoGrid