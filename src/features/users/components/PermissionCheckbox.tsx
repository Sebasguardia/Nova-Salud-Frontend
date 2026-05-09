import Checkbox from '@/components/ui/Checkbox'
import type { UserPermission } from '../types/users.types'
import { PERMISSION_TYPES } from '../constants/users.constants'

interface Props {
  permission: UserPermission
  onChange:   (key: keyof Omit<UserPermission, 'module'>, value: boolean) => void
  disabled?:  boolean
}

const PermissionCheckbox = ({ permission, onChange, disabled }: Props) => (
  <div className="grid grid-cols-4 gap-2">
    {PERMISSION_TYPES.map(({ key, label }) => (
      <Checkbox
        key={key}
        label={label}
        checked={permission[key]}
        disabled={disabled}
        onChange={(e) => onChange(key, e.target.checked)}
      />
    ))}
  </div>
)

export default PermissionCheckbox