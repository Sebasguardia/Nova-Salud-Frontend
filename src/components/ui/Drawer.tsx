import { useEffect } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { X } from 'lucide-react'
import IconButton from './IconButton'

interface DrawerProps {
  isOpen:    boolean
  onClose:   () => void
  title?:    string
  children:  React.ReactNode
  width?:    string
}

const Drawer = ({ isOpen, onClose, title, children, width = 'w-96' }: DrawerProps) => {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose() }
    if (isOpen) document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-black/40 dark:bg-black/60"
            onClick={onClose}
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.3, ease: 'easeOut' }}
            className={`relative ${width} h-full card rounded-none rounded-l-2xl flex flex-col z-10 overflow-hidden`}
          >
            <div className="flex items-center justify-between px-5 py-4 border-b border-black/8 dark:border-white/8 flex-shrink-0">
              {title && <h3 className="font-medium text-light-text dark:text-dark-text">{title}</h3>}
              <IconButton icon={X} size="sm" onClick={onClose} className="ml-auto" />
            </div>
            <div className="flex-1 overflow-y-auto p-5">{children}</div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}

export default Drawer