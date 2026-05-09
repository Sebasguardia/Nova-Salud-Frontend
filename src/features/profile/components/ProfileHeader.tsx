import Avatar  from '@/components/ui/Avatar'
import Badge   from '@/components/ui/Badge'
import { formatDate } from '@/utils/formatDate'
import type { ProfileData } from '../types/profile.types'

interface Props { profile: ProfileData }

const ProfileHeader = ({ profile }: Props) => (
  <div className="flex items-center gap-4">
    <Avatar name={`${profile.firstName} ${profile.lastName}`} size="lg" />
    <div>
      <h2 className="text-lg font-semibold text-light-text dark:text-dark-text font-display">
        {profile.firstName} {profile.lastName}
      </h2>
      <p className="text-xs text-light-muted dark:text-dark-muted">{profile.email}</p>
      <div className="flex items-center gap-2 mt-1.5 flex-wrap">
        <Badge variant={profile.role === 'ADMIN' ? 'warning' : 'neutral'} size="sm">
          {profile.role === 'ADMIN' ? 'Administrador' : 'Usuario'}
        </Badge>
        <span className="text-[10px] text-light-muted dark:text-dark-muted">
          {profile.position}
        </span>
        {profile.lastLogin && (
          <span className="text-[10px] text-light-muted dark:text-dark-muted">
            · Último acceso: {formatDate(profile.lastLogin)}
          </span>
        )}
      </div>
    </div>
  </div>
)

export default ProfileHeader