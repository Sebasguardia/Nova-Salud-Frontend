import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/utils/cn'

interface AccordionItem {
  key:      string
  label:    string
  children: React.ReactNode
}

interface AccordionProps {
  items:      AccordionItem[]
  className?: string
}

const Accordion = ({ items, className }: AccordionProps) => {
  const [open, setOpen] = useState<string | null>(null)

  return (
    <div className={cn('flex flex-col divide-y divide-black/8 dark:divide-white/8', className)}>
      {items.map((item) => (
        <div key={item.key}>
          <button
            onClick={() => setOpen(open === item.key ? null : item.key)}
            className="w-full flex items-center justify-between py-3 px-1 text-sm font-medium text-left text-light-text dark:text-dark-text hover:text-amber-main dark:hover:text-amber-gold transition-colors"
          >
            {item.label}
            <ChevronDown
              size={15}
              className={cn(
                'text-light-muted dark:text-dark-muted transition-transform duration-200 flex-shrink-0',
                open === item.key && 'rotate-180',
              )}
            />
          </button>
          <AnimatePresence initial={false}>
            {open === item.key && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden"
              >
                <div className="pb-3 px-1 text-sm text-light-muted dark:text-dark-muted">
                  {item.children}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      ))}
    </div>
  )
}

export default Accordion