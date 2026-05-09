import { formatAmount } from '@/utils/formatCurrency'
import { useCartCalculation } from '../hooks/useCartCalculation'
import { useDiscountRules }   from '../hooks/useDiscountRules'
import TaxLine    from './TaxLine'
import DiscountBadge from './DiscountBadge'
import Divider    from '@/components/ui/Divider'

const SaleSummary = () => {
  const { subtotal, tax, discount, total, pointsEarned, pointsDiscount } = useCartCalculation()
  const { getApplicableLabels } = useDiscountRules()
  const discountLabels = getApplicableLabels(subtotal)

  return (
    <div className="flex flex-col gap-2 p-4 rounded-xl bg-black/2 dark:bg-white/3">
      <div className="flex items-center justify-between text-xs">
        <span className="text-light-muted dark:text-dark-muted">Subtotal</span>
        <span className="text-light-text dark:text-dark-text tabular-nums">
          {formatAmount(subtotal)}
        </span>
      </div>

      {discountLabels.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {discountLabels.map((label) => (
            <DiscountBadge key={label} label={label} />
          ))}
        </div>
      )}

      {discount > 0 && (
        <div className="flex items-center justify-between text-xs">
          <span className="text-success-main dark:text-green-400">Descuento</span>
          <span className="text-success-main dark:text-green-400 tabular-nums">
            - {formatAmount(discount)}
          </span>
        </div>
      )}

      {pointsDiscount > 0 && (
        <div className="flex items-center justify-between text-xs">
          <span className="text-amber-main dark:text-amber-gold">Puntos canjeados</span>
          <span className="text-amber-main dark:text-amber-gold tabular-nums">
            - {formatAmount(pointsDiscount)}
          </span>
        </div>
      )}

      <TaxLine amount={tax} />
      <Divider />

      <div className="flex items-center justify-between">
        <span className="text-sm font-semibold text-light-text dark:text-dark-text">Total</span>
        <span className="text-lg font-bold text-amber-main dark:text-amber-gold tabular-nums">
          {formatAmount(total)}
        </span>
      </div>

      {pointsEarned > 0 && (
        <p className="text-[10px] text-light-muted dark:text-dark-muted text-center mt-1">
          ⭐ Gana {pointsEarned} puntos con esta compra
        </p>
      )}
    </div>
  )
}

export default SaleSummary