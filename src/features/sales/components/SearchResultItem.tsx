import { formatAmount } from '@/utils/formatCurrency'
import { cn } from '@/utils/cn'
import type { CartItemUI } from '../types/sales.types'

interface Props {
  product:  CartItemUI
  onSelect: (p: CartItemUI) => void
}

const SearchResultItem = ({ product, onSelect }: Props) => (
  <button
    onClick={() => onSelect(product)}
    disabled={product.currentStock === 0}
    className={cn(
      'w-full flex items-center justify-between px-4 py-2.5 text-left transition-colors',
      'hover:bg-black/3 dark:hover:bg-white/5',
      'disabled:opacity-50 disabled:cursor-not-allowed',
    )}
  >
    <div className="flex flex-col min-w-0">
      <span className="text-sm text-light-text dark:text-dark-text truncate">
        {product.commercialName}
      </span>
      <span className="text-[10px] font-mono text-light-muted dark:text-dark-muted">
        {product.sku}
      </span>
    </div>
    <div className="flex flex-col items-end ml-4 flex-shrink-0">
      <span className="text-sm font-medium text-amber-main dark:text-amber-gold">
        {formatAmount(product.salePrice)}
      </span>
      <span className={cn(
        'text-[10px]',
        product.currentStock === 0
          ? 'text-danger-main dark:text-red-400'
          : 'text-light-muted dark:text-dark-muted',
      )}>
        Stock: {product.currentStock}
      </span>
    </div>
  </button>
)

export default SearchResultItem