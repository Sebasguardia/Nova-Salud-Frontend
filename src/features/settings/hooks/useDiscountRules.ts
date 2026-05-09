import { useState, useEffect, useCallback } from 'react'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { settingsService } from '../services/settings.service'
import type { DiscountRule } from '../types/settings.types'

export const useDiscountRules = () => {
  const [rules,   setRules]   = useState<DiscountRule[]>([])
  const [loading, setLoading] = useState(true)

  const fetch = useCallback(async () => {
    try {
      setLoading(true)
      const data = await settingsService.getDiscountRules()
      setRules(data ?? [])
    } catch { setRules([]) }
    finally  { setLoading(false) }
  }, [])

  useEffect(() => { fetch() }, [fetch])

  const deleteRule = async (id: string) => {
    try {
      await settingsService.deleteDiscountRule(id)
      toast.success('Regla eliminada')
      fetch()
    } catch (err) {
      const msg = isAxiosError(err) ? (err.response?.data?.message ?? 'Error') : 'Error'
      toast.error(msg)
    }
  }

  return { rules, loading, refetch: fetch, deleteRule }
}