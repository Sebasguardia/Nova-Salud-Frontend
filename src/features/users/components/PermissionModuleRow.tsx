import { cn } from '@/utils/cn'
import PermissionCheckbox from './PermissionCheckbox'
import { MODULE_LABELS }  from '../constants/users.constants'
import type { UserPermission } from '../types/users.types'

interface Props {
  permission: UserPermission
  onChange:   (key: keyof Omit<UserPermission, 'module'>, value: boolean) => void
  isAdmin?:   boolean
}

const PermissionModuleRow = ({ permission, onChange, isAdmin }: Props) => (
  <div className={cn(
    'flex flex-col sm:flex-row sm:items-center gap-3 py-3 px-3 rounded-xl',
    'bg-black/2 dark:bg-white/3',
    isAdmin && 'opacity-60',
  )}>
    <div className="w-32 flex-shrink-0">
      <p className="text-xs font-medium text-light-text dark:text-dark-text">
        {MODULE_LABELS[permission.module] ?? permission.module}
      </p>
    </div>
    <div className="flex-1">
      <PermissionCheckbox
        permission={permission}
        onChange={onChange}
        disabled={isAdmin}
      />
    </div>
  </div>
)

export default PermissionModuleRow