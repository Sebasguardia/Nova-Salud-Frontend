import { useEffect, useState } from 'react'
import { TrendingUp } from 'lucide-react'
import SkeletonCard from '@/components/feedback/SkeletonCard'
import EmptyState   from '@/components/feedback/EmptyState'
import type { TopProduct } from '../types/dashboard.types'

const TopProductsWidget = () => {
  const [products, setProducts] = useState<TopProduct[]>([])
  const [loading,  setLoading]  = useState(true)

  useEffect(() => {
    const fetch = async () => {
      try {
        // reutilizamos el endpoint de reportes con el período del mes
        const res = await import('@/libs/axios').then((m) => m.default)
        const data = await res.get('/reports/top-products?period=month')
        setProducts((data.data.data as TopProduct[]).slice(0, 5))
      } catch {
        setProducts([])
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  if (loading) return <SkeletonCard lines={3} className="h-full" />

  const max = Math.max(...products.map((p) => p.totalQty), 1)

  return (
    <div className="flex flex-col gap-3 h-full">
      <p className="text-sm font-medium text-light-text dark:text-dark-text">
        Top productos del mes
      </p>

      {products.length === 0 ? (
        <EmptyState icon={TrendingUp} title="Sin datos" description="No hay ventas este mes" className="py-4" />
      ) : (
        <div className="flex flex-col gap-2.5">
          {products.map((p, i) => {
            const pct = Math.round((p.totalQty / max) * 100)
            return (
              <div key={p.productId} className="flex flex-col gap-1">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="text-[10px] font-medium text-light-muted dark:text-dark-muted w-4 flex-shrink-0">
                      #{i + 1}
                    </span>
                    <span className="text-xs text-light-text dark:text-dark-text truncate">
                      {p.name}
                    </span>
                  </div>
                  <span className="text-[10px] text-light-muted dark:text-dark-muted flex-shrink-0 ml-2">
                    {p.totalQty} u.
                  </span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-black/5 dark:bg-white/5 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-amber-main dark:bg-amber-gold transition-all duration-700"
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>
            )
          })}
        </div>
      )}
    </div>
  )
}

export default TopProductsWidget