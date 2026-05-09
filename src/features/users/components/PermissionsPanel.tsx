import Button from '@/components/ui/Button'
import PermissionModuleRow from './PermissionModuleRow'
import { usePermissions }  from '../hooks/usePermissions'
import type { UserData } from '../types/users.types'

interface Props {
  user:       UserData
  onSuccess?: () => void
}

const PermissionsPanel = ({ user, onSuccess }: Props) => {
  const { permissions, toggle, save, loading } = usePermissions(user, onSuccess)
  const isAdmin = user.role === 'ADMIN'

  return (
    <div className="flex flex-col gap-3">
      {isAdmin && (
        <p className="text-xs text-amber-main dark:text-amber-gold bg-amber-main/8 dark:bg-amber-gold/8 px-3 py-2 rounded-lg">
          Este usuario es Administrador y tiene acceso total por defecto.
        </p>
      )}

      {/* Column headers */}
      <div className="hidden sm:flex items-center gap-3 px-3">
        <div className="w-32 flex-shrink-0" />
        <div className="flex-1 grid grid-cols-4 gap-2">
          {['Ver', 'Crear', 'Editar', 'Eliminar'].map((h) => (
            <p key={h} className="text-[10px] font-medium text-light-muted dark:text-dark-muted uppercase tracking-wide text-center">
              {h}
            </p>
          ))}
        </div>
      </div>

      {permissions.map((perm) => (
        <PermissionModuleRow
          key={perm.module}
          permission={perm}
          onChange={(key, value) => toggle(perm.module, key, value)}
          isAdmin={isAdmin}
        />
      ))}

      {!isAdmin && (
        <div className="flex justify-end pt-2">
          <Button size="sm" loading={loading} onClick={save}>
            Guardar permisos
          </Button>
        </div>
      )}
    </div>
  )
}

export default PermissionsPanel