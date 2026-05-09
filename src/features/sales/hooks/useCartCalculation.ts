import { useMemo } from 'react'
import { useCartStore } from '../stores/cart.store'
import {
  calcCartSubtotal,
  calcTax,
  calcTotal,
  calcPointsEarned,
  calcPointsDiscount,
} from '../utils/cart.utils'

export const useCartCalculation = () => {
  const items       = useCartStore((s) => s.items)
  const pointsToUse = useCartStore((s) => s.pointsToUse)
  const discount    = useCartStore((s) => s.discount)

  const subtotal = useMemo(() => calcCartSubtotal(items), [items])

  const pointsDiscount = useMemo(
    () => calcPointsDiscount(pointsToUse),
    [pointsToUse],
  )

  const totalDiscount = useMemo(
    () => parseFloat((discount + pointsDiscount).toFixed(2)),
    [discount, pointsDiscount],
  )

  const tax = useMemo(() => calcTax(subtotal), [subtotal])

  const total = useMemo(
    () => calcTotal(subtotal, totalDiscount, tax),
    [subtotal, totalDiscount, tax],
  )

  const pointsEarned = useMemo(
    () => calcPointsEarned(total),
    [total],
  )

  const itemCount = useMemo(
    () => items.reduce((s, i) => s + i.quantity, 0),
    [items],
  )

  return {
    subtotal,
    tax,
    discount:       totalDiscount,
    pointsDiscount,
    total,
    pointsEarned,
    itemCount,
    isEmpty: items.length === 0,
  }
}