import type { CartItemUI } from '../types/sales.types'

export const calcSubtotal = (item: CartItemUI): number =>
  parseFloat((item.salePrice * item.quantity).toFixed(2))

export const calcCartSubtotal = (items: CartItemUI[]): number =>
  parseFloat(items.reduce((s, i) => s + calcSubtotal(i), 0).toFixed(2))

export const calcTax = (subtotal: number): number =>
  parseFloat((subtotal * 0.18).toFixed(2))

export const calcTotal = (subtotal: number, discount: number, tax: number): number =>
  parseFloat(Math.max(0, subtotal - discount + tax).toFixed(2))

export const calcPointsEarned = (total: number, pointsPerSol = 1): number =>
  Math.floor(total * pointsPerSol)

export const calcPointsDiscount = (points: number, pointsValue = 0.01): number =>
  parseFloat((points * pointsValue).toFixed(2))