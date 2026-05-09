import { motion } from 'motion/react'
import { cn } from '@/utils/cn'

interface PageWrapperProps {
  children:   React.ReactNode
  className?: string
}

const PageWrapper = ({ children, className }: PageWrapperProps) => (
  <motion.div
    initial={{ opacity: 0, y: 10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.25, ease: 'easeOut' }}
    className={cn('flex-1 overflow-y-auto p-6', className)}
  >
    {children}
  </motion.div>
)

export default PageWrapper