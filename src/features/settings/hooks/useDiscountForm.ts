import { useState } from 'react'
import { useForm }  from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { settingsService } from '../services/settings.service'
import { discountRuleSchema, type DiscountRuleFormValues } from '../validations/settings.schemas'
import type { DiscountRule } from '../types/settings.types'

export const useDiscountForm = (rule?: DiscountRule | null, onSuccess?: () => void) => {
  const [loading,  setLoading]  = useState(false)
  const isEditing = !!rule

  const form = useForm<DiscountRuleFormValues>({
    resolver: zodResolver(discountRuleSchema),
    defaultValues: rule ? {
      name:      rule.name,
      type:      rule.type,
      value:     Number(rule.value),
      condition: rule.condition ?? '',
      isActive:  rule.isActive,
      priority:  rule.priority,
    } : { isActive: true, priority: 0 },
  })

  const onSubmit = async (data: DiscountRuleFormValues) => {
    try {
      setLoading(true)
      const payload = {
        ...data,
        value:    Number(data.value),
        priority: Number(data.priority ?? 0),
        type:     data.type as any,
      }
      if (isEditing) {
        await settingsService.updateDiscountRule(rule.id, payload)
        toast.success('Regla actualizada')
      } else {
        await settingsService.createDiscountRule(payload)
        toast.success('Regla creada')
      }
      onSuccess?.()
    } catch (err) {
      const msg = isAxiosError(err) ? (err.response?.data?.message ?? 'Error') : 'Error'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return { form, onSubmit, loading, isEditing }
}