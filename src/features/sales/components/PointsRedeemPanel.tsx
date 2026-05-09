import { useState } from 'react'
import { Star } from 'lucide-react'
import Toggle from '@/components/ui/Toggle'
import { useCartStore } from '../stores/cart.store'
import { calcPointsDiscount } from '../utils/cart.utils'

const PointsRedeemPanel = () => {
  const { client, pointsToUse, setPoints } = useCartStore()
  const [enabled, setEnabled] = useState(false)

  if (!client?.pointsBalance || client.pointsBalance === 0) return null

  const handleToggle = (v: boolean) => {
    setEnabled(v)
    setPoints(v ? client.pointsBalance! : 0)
  }

  const discount = calcPointsDiscount(client.pointsBalance)

  return (
    <div className="flex items-center justify-between gap-3 px-3 py-2.5 rounded-xl bg-black/3 dark:bg-white/3">
      <div className="flex items-center gap-2">
        <Star size={13} className="text-amber-main dark:text-amber-gold" />
        <div>
          <p className="text-xs font-medium text-light-text dark:text-dark-text">
            Canjear puntos
          </p>
          <p className="text-[10px] text-light-muted dark:text-dark-muted">
            {client.pointsBalance} pts = S/. {discount.toFixed(2)} de descuento
          </p>
        </div>
      </div>
      <Toggle
        checked={enabled}
        onChange={handleToggle}
        size="sm"
      />
    </div>
  )
}

export default PointsRedeemPanel