import { NavLink } from 'react-router-dom'
import { cn } from '@/utils/cn'
import type { LucideIcon } from 'lucide-react'
import { useUIStore } from '@/stores/ui.store'
import Tooltip from '@/components/ui/Tooltip'

interface SidebarItemProps {
  to:       string
  icon:     LucideIcon
  label:    string
}

const SidebarItem = ({ to, icon: Icon, label }: SidebarItemProps) => {
  const sidebarOpen = useUIStore((s) => s.sidebarOpen)

  const content = (
    <NavLink
      to={to}
      className={({ isActive }) => cn(
        'flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all duration-150',
        'font-medium',
        isActive
          ? 'nav-active'
          : 'text-light-muted dark:text-dark-muted hover:bg-black/5 dark:hover:bg-white/5 hover:text-light-text dark:hover:text-white',
      )}
    >
      <Icon size={17} className="flex-shrink-0" />
      {sidebarOpen && <span className="truncate">{label}</span>}
    </NavLink>
  )

  if (!sidebarOpen) {
    return <Tooltip content={label} position="right">{content}</Tooltip>
  }

  return content
}

export default SidebarItem