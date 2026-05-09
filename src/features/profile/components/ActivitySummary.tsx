import { formatDate, formatRelative } from '@/utils/formatDate'
import type { ProfileData } from '../types/profile.types'

interface Props { profile: ProfileData }

const ActivitySummary = ({ profile }: Props) => (
  <div className="grid grid-cols-2 gap-3">
    {[
      { label: 'Miembro desde',  value: formatDate(profile.createdAt) },
      { label: 'Último acceso',  value: profile.lastLogin ? formatRelative(profile.lastLogin) : 'Nunca' },
      { label: 'Estado cuenta',  value: profile.isActive ? 'Activa' : 'Inactiva' },
      { label: 'Cambio de clave',value: profile.mustChangePassword ? 'Pendiente' : 'Al día' },
    ].map(({ label, value }) => (
      <div key={label} className="flex flex-col gap-0.5 p-3 rounded-xl bg-black/2 dark:bg-white/3">
        <p className="text-[10px] text-light-muted dark:text-dark-muted">{label}</p>
        <p className="text-sm font-medium text-light-text dark:text-dark-text">{value}</p>
      </div>
    ))}
  </div>
)

export default ActivitySummary