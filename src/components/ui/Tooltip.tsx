import { useState } from 'react'
import { cn } from '@/utils/cn'

type TooltipPosition = 'top' | 'bottom' | 'left' | 'right'

interface TooltipProps {
  content:    string
  children:   React.ReactNode
  position?:  TooltipPosition
  className?: string
}

const positionClasses: Record<TooltipPosition, string> = {
  top:    'bottom-full left-1/2 -translate-x-1/2 mb-2',
  bottom: 'top-full left-1/2 -translate-x-1/2 mt-2',
  left:   'right-full top-1/2 -translate-y-1/2 mr-2',
  right:  'left-full top-1/2 -translate-y-1/2 ml-2',
}

const Tooltip = ({ content, children, position = 'top', className }: TooltipProps) => {
  const [visible, setVisible] = useState(false)

  return (
    <div
      className={cn('relative inline-flex', className)}
      onMouseEnter={() => setVisible(true)}
      onMouseLeave={() => setVisible(false)}
    >
      {children}
      {visible && (
        <div className={cn(
          'absolute z-50 px-2 py-1 text-xs font-medium rounded-lg whitespace-nowrap pointer-events-none',
          'bg-light-nav text-light-bg dark:bg-white dark:text-[#0E0E0E]',
          'shadow-lg',
          positionClasses[position],
        )}>
          {content}
        </div>
      )}
    </div>
  )
}

export default Tooltip