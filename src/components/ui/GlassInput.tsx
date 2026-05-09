import { useState, useRef } from 'react'
import { Search, X } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { cn } from '@/utils/cn'

interface GlassInputProps {
  value:       string
  onChange:    (value: string) => void
  placeholder?: string
  results?:    React.ReactNode
  loading?:    boolean
  className?:  string
  onFocus?:    () => void
  onBlur?:     () => void
}

const GlassInput = ({
  value, onChange, placeholder = 'Buscar...', results,
  loading, className, onFocus, onBlur,
}: GlassInputProps) => {
  const [focused, setFocused] = useState(false)
  const inputRef = useRef<HTMLInputElement>(null)
  const hasResults = focused && results

  return (
    <motion.div
      animate={{ boxShadow: focused ? '0 0 0 2px rgba(217,119,6,0.3)' : '0 0 0 0px transparent' }}
      transition={{ duration: 0.2 }}
      className={cn(
        'relative rounded-xl overflow-hidden',
        'bg-white/80 dark:bg-white/5',
        'border border-black/10 dark:border-white/10',
        focused && 'border-amber-main/40 dark:border-amber-gold/30',
        'backdrop-filter backdrop-blur-sm',
        className,
      )}
    >
      {/* Input row */}
      <div className="flex items-center gap-2 px-3 h-10">
        {loading ? (
          <svg className="animate-spin w-4 h-4 text-light-muted dark:text-dark-muted flex-shrink-0" viewBox="0 0 24 24" fill="none">
            <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="3" strokeOpacity="0.25" />
            <path d="M12 2a10 10 0 0 1 10 10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        ) : (
          <Search size={15} className="text-light-muted dark:text-dark-muted flex-shrink-0" />
        )}
        <input
          ref={inputRef}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          onFocus={() => { setFocused(true); onFocus?.() }}
          onBlur={() => { setTimeout(() => { setFocused(false); onBlur?.() }, 150) }}
          className="flex-1 bg-transparent text-sm text-light-text dark:text-dark-text outline-none placeholder:text-light-muted dark:placeholder:text-dark-muted"
        />
        <AnimatePresence>
          {value && (
            <motion.button
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              onClick={() => { onChange(''); inputRef.current?.focus() }}
              className="text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-white transition-colors"
            >
              <X size={13} />
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Results panel */}
      <AnimatePresence>
        {hasResults && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="border-t border-black/8 dark:border-white/8 overflow-hidden max-h-72 overflow-y-auto"
          >
            {results}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default GlassInput