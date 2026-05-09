import { motion } from 'motion/react'

interface AuthCardProps {
  title:       string
  description?: string
  children:    React.ReactNode
}

const AuthCard = ({ title, description, children }: AuthCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.4, ease: 'easeOut' }}
    className="card p-8"
  >
    {/* Logo */}
    <div className="flex items-center gap-2.5 mb-7">
      <div className="w-9 h-9 rounded-xl bg-amber-main dark:bg-amber-gold flex items-center justify-center">
        <span className="text-white dark:text-[#0E0E0E] font-bold text-base">B</span>
      </div>
      <span className="font-bold text-light-text dark:text-dark-text font-display">
        BoticaSystem
      </span>
    </div>

    <h1 className="text-xl font-semibold text-light-text dark:text-dark-text font-display mb-1">
      {title}
    </h1>
    {description && (
      <p className="text-sm text-light-muted dark:text-dark-muted mb-6">{description}</p>
    )}

    {children}
  </motion.div>
)

export default AuthCard