import { motion, AnimatePresence } from 'motion/react'
import { AlertTriangle, X } from 'lucide-react'
import { useState } from 'react'
import type { StockAlert } from '../types/dashboard.types'

interface Props { alerts: StockAlert[] }

const AlertsBanner = ({ alerts }: Props) => {
  const [dismissed, setDismissed] = useState(false)
  const critical = alerts.filter((a) => a.stockStatus === 'critical')

  if (critical.length === 0 || dismissed) return null

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        className="flex items-center gap-3 px-4 py-2.5 rounded-xl
          bg-danger-light dark:bg-red-900/20
          border border-danger-main/20 dark:border-red-500/20"
      >
        <AlertTriangle size={15} className="text-danger-main dark:text-red-400 flex-shrink-0 animate-pulse-slow" />
        <p className="text-xs text-danger-main dark:text-red-400 flex-1">
          <span className="font-medium">{critical.length} producto{critical.length > 1 ? 's' : ''} sin stock:</span>{' '}
          {critical.slice(0, 3).map((a) => a.commercialName).join(', ')}
          {critical.length > 3 && ` y ${critical.length - 3} más`}
        </p>
        <button
          onClick={() => setDismissed(true)}
          aria-label="Cerrar alerta"
          className="text-danger-main dark:text-red-400 hover:opacity-60 transition-opacity"
        >
          <X size={13} />
        </button>
      </motion.div>
    </AnimatePresence>
  )
}

export default AlertsBanner