import { formatAmount } from '@/utils/formatCurrency'

interface Props { amount: number }

const TaxLine = ({ amount }: Props) => (
  <div className="flex items-center justify-between text-xs text-light-muted dark:text-dark-muted">
    <span>IGV (18%)</span>
    <span className="tabular-nums">{formatAmount(amount)}</span>
  </div>
)

export default TaxLine