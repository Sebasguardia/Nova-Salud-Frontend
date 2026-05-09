import { create } from 'zustand'
import type { CartItemUI, ClientInfo } from '../types/sales.types'
import {
  calcCartSubtotal, calcTax, calcTotal,
  calcPointsEarned, calcPointsDiscount,
} from '../utils/cart.utils'

interface CartState {
  items:       CartItemUI[]
  client:      ClientInfo | null
  pointsToUse: number
  discount:    number

  addItem:      (item: CartItemUI) => void
  removeItem:   (productId: string) => void
  updateQty:    (productId: string, qty: number) => void
  setClient:    (client: ClientInfo | null) => void
  setPoints:    (points: number) => void
  setDiscount:  (discount: number) => void
  clearCart:    () => void

  getSubtotal:      () => number
  getTax:           () => number
  getDiscount:      () => number
  getTotal:         () => number
  getPointsEarned:  () => number
}

export const useCartStore = create<CartState>((set, get) => ({
  items:       [],
  client:      null,
  pointsToUse: 0,
  discount:    0,

  addItem: (newItem) =>
    set((s) => {
      const exists = s.items.find((i) => i.productId === newItem.productId)
      if (exists) {
        return {
          items: s.items.map((i) =>
            i.productId === newItem.productId && i.quantity < i.currentStock
              ? { ...i, quantity: i.quantity + 1 }
              : i,
          ),
        }
      }
      return { items: [...s.items, { ...newItem, quantity: 1 }] }
    }),

  removeItem: (productId) =>
    set((s) => ({ items: s.items.filter((i) => i.productId !== productId) })),

  updateQty: (productId, qty) =>
    set((s) => ({
      items: qty <= 0
        ? s.items.filter((i) => i.productId !== productId)
        : s.items.map((i) =>
            i.productId === productId
              ? { ...i, quantity: Math.min(qty, i.currentStock) }
              : i,
          ),
    })),

  setClient:   (client)   => set({ client, pointsToUse: 0 }),
  setPoints:   (points)   => set({ pointsToUse: points }),
  setDiscount: (discount) => set({ discount }),
  clearCart:   ()         => set({ items: [], client: null, pointsToUse: 0, discount: 0 }),

  getSubtotal: () => calcCartSubtotal(get().items),

  getTax: () => {
    const sub = calcCartSubtotal(get().items)
    return calcTax(sub)
  },

  getDiscount: () => {
    const { discount, pointsToUse } = get()
    const pointsDiscount = calcPointsDiscount(pointsToUse)
    return parseFloat((discount + pointsDiscount).toFixed(2))
  },

  getTotal: () => {
    const sub      = calcCartSubtotal(get().items)
    const tax      = calcTax(sub)
    const disc     = get().getDiscount()
    return calcTotal(sub, disc, tax)
  },

  getPointsEarned: () => calcPointsEarned(get().getTotal()),
}))