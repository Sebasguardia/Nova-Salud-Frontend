import { Minus, Plus, Trash2 } from 'lucide-react'
import { motion } from 'motion/react'
import { formatAmount } from '@/utils/formatCurrency'
import { useCartStore } from '../stores/cart.store'
import type { CartItemUI } from '../types/sales.types'

interface Props { item: CartItemUI }

const CartItem = ({ item }: Props) => {
  const { updateQty, removeItem } = useCartStore()

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -20 }}
      transition={{ duration: 0.2 }}
      className="flex items-center gap-3 py-3 border-b border-black/5 dark:border-white/5 last:border-0"
    >
      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-xs font-medium text-light-text dark:text-dark-text truncate">
          {item.commercialName}
        </p>
        <p className="text-[10px] text-light-muted dark:text-dark-muted mt-0.5">
          {formatAmount(item.salePrice)} × {item.quantity}
        </p>
      </div>

      {/* Qty controls */}
      <div className="flex items-center gap-1.5 flex-shrink-0">
        <button
          onClick={() => updateQty(item.productId, item.quantity - 1)}
          aria-label="Reducir"
          className="w-6 h-6 rounded-md bg-black/5 dark:bg-white/8 flex items-center justify-center
            hover:bg-black/10 dark:hover:bg-white/12 transition-colors"
        >
          <Minus size={10} />
        </button>
        <span className="text-sm font-medium text-light-text dark:text-dark-text w-6 text-center tabular-nums">
          {item.quantity}
        </span>
        <button
          onClick={() => updateQty(item.productId, item.quantity + 1)}
          disabled={item.quantity >= item.currentStock}
          aria-label="Aumentar"
          className="w-6 h-6 rounded-md bg-black/5 dark:bg-white/8 flex items-center justify-center
            hover:bg-black/10 dark:hover:bg-white/12 transition-colors disabled:opacity-40"
        >
          <Plus size={10} />
        </button>
      </div>

      {/* Subtotal */}
      <span className="text-sm font-semibold text-amber-main dark:text-amber-gold w-16 text-right tabular-nums flex-shrink-0">
        {formatAmount(item.salePrice * item.quantity)}
      </span>

      {/* Remove */}
      <button
        onClick={() => removeItem(item.productId)}
        aria-label="Eliminar"
        className="text-light-muted dark:text-dark-muted hover:text-danger-main dark:hover:text-red-400 transition-colors flex-shrink-0"
      >
        <Trash2 size={13} />
      </button>
    </motion.div>
  )
}

export default CartItem