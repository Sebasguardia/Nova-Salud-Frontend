import { cn } from '@/utils/cn'

interface Tab {
  key:    string
  label:  string
  count?: number
}

interface TabsProps {
  tabs:       Tab[]
  active:     string
  onChange:   (key: string) => void
  className?: string
}

const Tabs = ({ tabs, active, onChange, className }: TabsProps) => (
  <div className={cn('flex gap-1 border-b border-black/8 dark:border-white/8', className)}>
    {tabs.map((tab) => (
      <button
        key={tab.key}
        onClick={() => onChange(tab.key)}
        className={cn(
          'px-4 py-2.5 text-sm font-medium transition-all relative',
          'hover:text-light-text dark:hover:text-dark-text',
          active === tab.key
            ? 'text-amber-main dark:text-amber-gold after:absolute after:bottom-0 after:left-0 after:right-0 after:h-0.5 after:bg-amber-main dark:after:bg-amber-gold'
            : 'text-light-muted dark:text-dark-muted',
        )}
      >
        {tab.label}
        {tab.count !== undefined && (
          <span className="ml-1.5 text-xs bg-black/8 dark:bg-white/10 px-1.5 py-0.5 rounded-full">
            {tab.count}
          </span>
        )}
      </button>
    ))}
  </div>
)

export default Tabs