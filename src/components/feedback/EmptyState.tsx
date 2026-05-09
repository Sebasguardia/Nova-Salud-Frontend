import { cn } from '@/utils/cn'
import type { LucideIcon } from 'lucide-react'
import Button from '@/components/ui/Button'

interface EmptyStateProps {
  icon:         LucideIcon
  title:        string
  description:  string
  action?: {
    label:   string
    onClick: () => void
    icon?:   LucideIcon
  }
  className?: string
}

const EmptyState = ({ icon: Icon, title, description, action, className }: EmptyStateProps) => (
  <div className={cn('flex flex-col items-center justify-center text-center py-16 px-6', className)}>
    <div className="w-14 h-14 rounded-2xl bg-black/5 dark:bg-white/5 flex items-center justify-center mb-4">
      <Icon size={24} className="text-light-muted dark:text-dark-muted" />
    </div>
    <h3 className="text-sm font-medium text-light-text dark:text-dark-text mb-1.5">{title}</h3>
    <p className="text-sm text-light-muted dark:text-dark-muted max-w-xs mb-5">{description}</p>
    {action && (
      <Button size="sm" icon={action.icon} onClick={action.onClick}>
        {action.label}
      </Button>
    )}
  </div>
)

export default EmptyState