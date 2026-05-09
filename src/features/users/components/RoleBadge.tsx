import { cn } from '@/utils/cn'
import type { Role } from '../types/users.types'

interface Props { role: Role }

const RoleBadge = ({ role }: Props) => (
  <span className={cn(
    'inline-flex px-2 py-0.5 rounded-full text-[10px] font-medium',
    role === 'ADMIN'
      ? 'bg-amber-main/10 text-amber-main dark:bg-amber-gold/15 dark:text-amber-gold'
      : 'bg-black/5 text-light-muted dark:bg-white/10 dark:text-dark-muted',
  )}>
    {role === 'ADMIN' ? 'Administrador' : 'Usuario'}
  </span>
)

export default RoleBadge