import { useState, useEffect } from 'react'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import { settingsService } from '../services/settings.service'
import type { SystemSettings } from '../types/settings.types'

export const useSettings = () => {
  const [settings, setSettings] = useState<SystemSettings | null>(null)
  const [loading,  setLoading]  = useState(true)
  const [saving,   setSaving]   = useState(false)

  useEffect(() => {
    const fetch = async () => {
      try {
        const data = await settingsService.getAll()
        setSettings(data)
      } catch { setSettings(null) }
      finally  { setLoading(false) }
    }
    fetch()
  }, [])

  const save = async (values: Record<string, string>) => {
    try {
      setSaving(true)
      const updated = await settingsService.updateMany(values)
      setSettings(updated)
      toast.success('Configuración guardada')
    } catch (err) {
      const msg = isAxiosError(err) ? (err.response?.data?.message ?? 'Error') : 'Error'
      toast.error(msg)
    } finally {
      setSaving(false)
    }
  }

  return { settings, loading, saving, save }
}