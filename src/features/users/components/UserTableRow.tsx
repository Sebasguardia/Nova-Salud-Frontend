import { Eye, RotateCcw, ToggleLeft, ToggleRight } from 'lucide-react'
import { formatDate } from '@/utils/formatDate'
import Avatar          from '@/components/ui/Avatar'
import IconButton      from '@/components/ui/IconButton'
import RoleBadge       from './RoleBadge'
import UserStatusBadge from './UserStatusBadge'
import type { UserData } from '../types/users.types'

interface Props {
  user:         UserData
  onView:       (u: UserData) => void
  onReset:      (id: string, name: string) => void
  onToggle:     (id: string) => void
}

const UserTableRow = ({ user, onView, onReset, onToggle }: Props) => {
  const fullName = `${user.firstName} ${user.lastName}`

  return (
    <tr>
      <td className="px-4 py-3">
        <div className="flex items-center gap-3">
          <Avatar name={fullName} size="sm" />
          <div>
            <p className="text-sm font-medium text-light-text dark:text-dark-text">{fullName}</p>
            <p className="text-[10px] text-light-muted dark:text-dark-muted">{user.email}</p>
          </div>
        </div>
      </td>
      <td className="px-4 py-3">
        <span className="text-xs font-mono text-light-muted dark:text-dark-muted">{user.dni}</span>
      </td>
      <td className="px-4 py-3">
        <span className="text-xs text-light-muted dark:text-dark-muted">{user.position}</span>
      </td>
      <td className="px-4 py-3"><RoleBadge role={user.role} /></td>
      <td className="px-4 py-3"><UserStatusBadge isActive={user.isActive} /></td>
      <td className="px-4 py-3">
        <span className="text-xs text-light-muted dark:text-dark-muted">
          {user.lastLogin ? formatDate(user.lastLogin) : 'Nunca'}
        </span>
      </td>
      <td className="px-4 py-3">
        <div className="flex items-center gap-1">
          <IconButton icon={Eye} size="sm" tooltip="Ver detalle" onClick={() => onView(user)} />
          <IconButton icon={RotateCcw} size="sm" tooltip="Resetear contraseña" onClick={() => onReset(user.id, fullName)} />
          <IconButton
            icon={user.isActive ? ToggleRight : ToggleLeft}
            size="sm"
            tooltip={user.isActive ? 'Desactivar' : 'Activar'}
            onClick={() => onToggle(user.id)}
          />
        </div>
      </td>
    </tr>
  )
}

export default UserTableRow