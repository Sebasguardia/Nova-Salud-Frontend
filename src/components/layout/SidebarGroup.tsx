import { cn } from '@/utils/cn'
import { useUIStore } from '@/stores/ui.store'

interface SidebarGroupProps {
  label:      string
  children:   React.ReactNode
  className?: string
}

const SidebarGroup = ({ label, children, className }: SidebarGroupProps) => {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen)

  return (
    <div className={cn('flex flex-col gap-0.5', className)}>
      {sidebarOpen && (
        <p className="text-[10px] font-medium uppercase tracking-widest text-light-muted dark:text-dark-muted px-3 mb-1">
          {label}
        </p>
      )}
      {children}
    </div>
  )
}

export default SidebarGroup