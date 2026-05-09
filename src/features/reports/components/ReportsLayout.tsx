import { type ReactNode } from 'react'
import { cn } from '@/utils/cn'

interface Section {
  title:    string
  children: ReactNode
  span?:    'full' | 'half'
  className?: string
}

interface Props { sections: Section[] }

const ReportsLayout = ({ sections }: Props) => (
  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
    {sections.map(({ title, children, span = 'half', className }) => (
      <div
        key={title}
        className={cn(
          'card p-5 flex flex-col gap-4',
          span === 'full' && 'lg:col-span-2',
          className,
        )}
      >
        <p className="text-sm font-semibold text-light-text dark:text-dark-text">
          {title}
        </p>
        {children}
      </div>
    ))}
  </div>
)

export default ReportsLayout