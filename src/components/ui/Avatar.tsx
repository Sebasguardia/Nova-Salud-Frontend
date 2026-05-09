import { cn } from '@/utils/cn'

interface AvatarProps {
  name:      string
  size?:     'sm' | 'md' | 'lg'
  className?: string
}

const sizes = { sm: 'w-7 h-7 text-xs', md: 'w-9 h-9 text-sm', lg: 'w-11 h-11 text-base' }

const getInitials = (name: string) =>
  name.split(' ').slice(0, 2).map((n) => n[0]).join('').toUpperCase()

const getColor = (name: string) => {
  const colors = [
    'bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300',
    'bg-green-100 text-green-800 dark:bg-green-900/40 dark:text-green-300',
    'bg-blue-100  text-blue-800  dark:bg-blue-900/40  dark:text-blue-300',
    'bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300',
  ]
  const idx = name.charCodeAt(0) % colors.length
  return colors[idx]
}

const Avatar = ({ name, size = 'md', className }: AvatarProps) => (
  <div className={cn(
    'rounded-full flex items-center justify-center font-medium flex-shrink-0',
    sizes[size],
    getColor(name),
    className,
  )}>
    {getInitials(name)}
  </div>
)

export default Avatar