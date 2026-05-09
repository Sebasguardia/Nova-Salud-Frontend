import PermissionTag from './PermissionTag'
import { MODULE_LABELS } from '@/features/users/constants/users.constants'
import { PERMISSION_TYPES } from '@/features/users/constants/users.constants'
import type { ProfileData } from '../types/profile.types'

interface Props { profile: ProfileData }

const PermissionsView = ({ profile }: Props) => (
  <div className="flex flex-col gap-4">
    {profile.role === 'ADMIN' && (
      <div className="px-3 py-2.5 rounded-xl bg-amber-main/8 dark:bg-amber-gold/8 text-xs text-amber-main dark:text-amber-gold font-medium">
        Eres Administrador — tienes acceso total al sistema
      </div>
    )}

    {profile.permissions.map((perm) => (
      <div key={perm.module} className="flex flex-col gap-2">
        <p className="text-xs font-medium text-light-text dark:text-dark-text">
          {MODULE_LABELS[perm.module] ?? perm.module}
        </p>
        <div className="flex flex-wrap gap-1.5">
          {PERMISSION_TYPES.map(({ key, label }) => (
            <PermissionTag key={key} label={label} granted={perm[key] || profile.role === 'ADMIN'} />
          ))}
        </div>
      </div>
    ))}
  </div>
)

export default PermissionsView