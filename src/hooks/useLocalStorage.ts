import { useState } from 'react'

export const useLocalStorage = <T>(key: string, initialValue: T) => {
  const [stored, setStored] = useState<T>(() => {
    try {
      const item = localStorage.getItem(key)
      return item ? (JSON.parse(item) as T) : initialValue
    } catch {
      return initialValue
    }
  })

  const setValue = (value: T) => {
    try {
      setStored(value)
      localStorage.setItem(key, JSON.stringify(value))
    } catch { /* silenciar */ }
  }

  return [stored, setValue] as const
}