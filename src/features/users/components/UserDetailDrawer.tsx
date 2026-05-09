import { useState } from 'react'
import Drawer   from '@/components/ui/Drawer'
import Tabs     from '@/components/ui/Tabs'
import TabPanel from '@/components/ui/TabPanel'
import Avatar   from '@/components/ui/Avatar'
import RoleBadge       from './RoleBadge'
import UserStatusBadge from './UserStatusBadge'
import PermissionsPanel from './PermissionsPanel'
import { formatDate }   from '@/utils/formatDate'
import type { UserData } from '../types/users.types'

const TABS = [
  { key: 'info',  label: 'Información' },
  { key: 'perms', label: 'Permisos' },
]

interface Props {
  user:      UserData | null
  onClose:   () => void
  onRefresh?: () => void
}

const UserDetailDrawer = ({ user, onClose, onRefresh }: Props) => {
  const [activeTab, setActiveTab] = useState('info')

  return (
    <Drawer isOpen={!!user} onClose={onClose} title="Detalle del usuario" width="w-[460px]">
      {user && (
        <div className="flex flex-col gap-4">
          {/* Avatar header */}
          <div className="flex items-center gap-3">
            <Avatar name={`${user.firstName} ${user.lastName}`} size="lg" />
            <div>
              <p className="font-semibold text-light-text dark:text-dark-text">
                {user.firstName} {user.lastName}
              </p>
              <p className="text-xs text-light-muted dark:text-dark-muted">{user.email}</p>
              <div className="flex gap-1.5 mt-1">
                <RoleBadge role={user.role} />
                <UserStatusBadge isActive={user.isActive} />
              </div>
            </div>
          </div>

          <Tabs tabs={TABS} active={activeTab} onChange={setActiveTab} />

          <TabPanel activeKey={activeTab} tabKey="info">
            <div className="flex flex-col gap-2 text-xs">
              {[
                { label: 'DNI',            value: user.dni },
                { label: 'Teléfono',       value: user.phone ?? '—' },
                { label: 'Cargo',          value: user.position },
                { label: 'Creado',         value: formatDate(user.createdAt) },
                { label: 'Último acceso',  value: user.lastLogin ? formatDate(user.lastLogin) : 'Nunca' },
                { label: 'Cambio clave',   value: user.mustChangePassword ? 'Pendiente' : 'Completado' },
              ].map(({ label, value }) => (
                <div key={label} className="flex justify-between py-2 border-b border-black/5 dark:border-white/5 last:border-0">
                  <span className="text-light-muted dark:text-dark-muted">{label}</span>
                  <span className="font-medium text-light-text dark:text-dark-text">{value}</span>
                </div>
              ))}
            </div>
          </TabPanel>

          <TabPanel activeKey={activeTab} tabKey="perms">
            <PermissionsPanel user={user} onSuccess={onRefresh} />
          </TabPanel>
        </div>
      )}
    </Drawer>
  )
}

export default UserDetailDrawer