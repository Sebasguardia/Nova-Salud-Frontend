import { useState, useEffect } from 'react'
import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'

export interface DiscountRule {
  id:        string
  name:      string
  type:      string
  value:     number | string
  condition: string | null
  isActive:  boolean
  priority:  number
}

export const useDiscountRules = () => {
  const [rules,   setRules]   = useState<DiscountRule[]>([])
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    const fetch = async () => {
      try {
        setLoading(true)
        const res = await apiClient.get(ENDPOINTS.SETTINGS.DISCOUNTS)
        const all: DiscountRule[] = res.data.data ?? []
        setRules(all.filter((r) => r.isActive))
      } catch {
        setRules([])
      } finally {
        setLoading(false)
      }
    }
    fetch()
  }, [])

  const getApplicableLabels = (cartTotal: number): string[] => {
    return rules
      .filter((r) => {
        if (r.type === 'BY_MINIMUM_AMOUNT') {
          try {
            const cond = JSON.parse(r.condition ?? '{}')
            return cartTotal >= (cond.minimumAmount ?? 0)
          } catch { return false }
        }
        return ['PERCENTAGE', 'FIXED_AMOUNT'].includes(r.type)
      })
      .map((r) => {
        const val = Number(r.value)
        if (r.type === 'PERCENTAGE' || r.type === 'BY_MINIMUM_AMOUNT') {
          return `${r.name} (${val}%)`
        }
        return `${r.name} (S/. ${val.toFixed(2)})`
      })
  }

  return { rules, loading, getApplicableLabels }
}