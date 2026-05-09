import { AnimatePresence } from 'motion/react'
import { useCart }      from '../hooks/useCart'
import CartItem         from './CartItem'
import CartEmptyState   from './CartEmptyState'

const SaleCart = () => {
  const { items } = useCart()

  return (
    <div className="flex-1 overflow-y-auto min-h-0">
      {items.length === 0 ? (
        <CartEmptyState />
      ) : (
        <AnimatePresence initial={false}>
          {items.map((item) => (
            <CartItem key={item.productId} item={item} />
          ))}
        </AnimatePresence>
      )}
    </div>
  )
}

export default SaleCart