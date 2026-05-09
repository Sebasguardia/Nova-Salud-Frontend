import { useCartStore } from '../stores/cart.store'
import type { CartItemUI } from '../types/sales.types'

export const useCart = () => {
  const store = useCartStore()

  const addItem = (item: CartItemUI) => {
    if (item.currentStock === 0) return
    store.addItem(item)
  }

  return {
    items:          store.items,
    client:         store.client,
    pointsToUse:    store.pointsToUse,
    subtotal:       store.getSubtotal(),
    tax:            store.getTax(),
    discount:       store.getDiscount(),
    total:          store.getTotal(),
    pointsEarned:   store.getPointsEarned(),
    addItem,
    removeItem:     store.removeItem,
    updateQty:      store.updateQty,
    setPoints:      store.setPoints,
    clearCart:      store.clearCart,
    isEmpty:        store.items.length === 0,
  }
}