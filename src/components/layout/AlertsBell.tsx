import { useState, useEffect } from 'react'
import { Bell } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { useAlertsStore } from '@/stores/alerts.store'
import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import { cn } from '@/utils/cn'

const AlertsBell = () => {
  const { alertCount, setAlertCount } = useAlertsStore()
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const fetch = async () => {
      try {
        const res = await apiClient.get(ENDPOINTS.ALERTS.COUNT)
        setAlertCount(res.data.data)
      } catch { /* silenciar */ }
    }
    fetch()
    const interval = setInterval(fetch, 2 * 60 * 1000)
    return () => clearInterval(interval)
  }, [setAlertCount])

  return (
    <div className="relative">
      <button
        onClick={() => setOpen(!open)}
        className="relative w-9 h-9 flex items-center justify-center rounded-lg hover:bg-black/5 dark:hover:bg-white/8 transition-colors"
        aria-label="Alertas"
      >
        <Bell size={18} className="text-light-muted dark:text-dark-muted" />
        {alertCount.count > 0 && (
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            className={cn(
              'absolute -top-0.5 -right-0.5 min-w-[16px] h-4 px-1',
              'flex items-center justify-center rounded-full text-[10px] font-medium text-white',
              alertCount.critical > 0 ? 'bg-danger-main' : 'bg-warning-main',
            )}
          >
            {alertCount.count > 9 ? '9+' : alertCount.count}
          </motion.span>
        )}
      </button>

      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-30" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: -8, scale: 0.97 }}
              animate={{ opacity: 1, y: 0,   scale: 1 }}
              exit={{    opacity: 0, y: -8, scale: 0.97 }}
              transition={{ duration: 0.15 }}
              className="absolute right-0 top-full mt-2 w-64 card shadow-lg z-40 p-3"
            >
              <p className="text-xs font-medium text-light-text dark:text-dark-text mb-2">
                Alertas activas
              </p>
              {alertCount.count === 0 ? (
                <p className="text-xs text-light-muted dark:text-dark-muted py-2 text-center">
                  Sin alertas activas
                </p>
              ) : (
                <div className="flex flex-col gap-1.5">
                  {alertCount.critical > 0 && (
                    <div className="flex items-center gap-2 p-2 rounded-lg bg-danger-light dark:bg-red-900/20">
                      <div className="w-1.5 h-1.5 rounded-full bg-danger-main animate-pulse-slow flex-shrink-0" />
                      <span className="text-xs text-danger-main dark:text-red-400">
                        {alertCount.critical} alerta{alertCount.critical > 1 ? 's' : ''} crítica{alertCount.critical > 1 ? 's' : ''}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 p-2 rounded-lg bg-warning-light dark:bg-amber-900/20">
                    <div className="w-1.5 h-1.5 rounded-full bg-warning-main flex-shrink-0" />
                    <span className="text-xs text-warning-main dark:text-amber-300">
                      {alertCount.count} total de alertas
                    </span>
                  </div>
                </div>
              )}
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  )
}

export default AlertsBell