import { cn } from '@/utils/cn'

interface PageHeaderProps {
  title:       string
  description?: string
  actions?:    React.ReactNode
  className?:  string
}

const PageHeader = ({ title, description, actions, className }: PageHeaderProps) => (
  <div className={cn('flex items-start justify-between gap-4 mb-6', className)}>
    <div>
      <h1 className="text-xl font-semibold text-light-text dark:text-dark-text font-display">
        {title}
      </h1>
      {description && (
        <p className="text-sm text-light-muted dark:text-dark-muted mt-0.5">
          {description}
        </p>
      )}
    </div>
    {actions && <div className="flex items-center gap-2 flex-shrink-0">{actions}</div>}
  </div>
)

export default PageHeader