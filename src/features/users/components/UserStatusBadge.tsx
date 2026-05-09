import { cn } from '@/utils/cn'

interface Props { isActive: boolean }

const UserStatusBadge = ({ isActive }: Props) => (
  <span className={cn(
    'inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium',
    isActive
      ? 'bg-success-light text-success-main dark:bg-green-900/20 dark:text-green-400'
      : 'bg-danger-light  text-danger-main  dark:bg-red-900/20   dark:text-red-400',
  )}>
    <span className="w-1.5 h-1.5 rounded-full bg-current" />
    {isActive ? 'Activo' : 'Inactivo'}
  </span>
)

export default UserStatusBadge