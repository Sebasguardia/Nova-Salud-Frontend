import PageWrapper from '@/components/layout/PageWrapper'
import PageHeader  from '@/components/layout/PageHeader'
import Tabs        from '@/components/ui/Tabs'
import TabPanel    from '@/components/ui/TabPanel'
import SkeletonCard from '@/components/feedback/SkeletonCard'
import { useState }  from 'react'

import ProfileHeader  from '../components/ProfileHeader'
import ProfileInfoForm from '../components/ProfileInfoForm'
import ChangePasswordForm from '../components/ChangePasswordForm'
import PermissionsView    from '../components/PermissionsView'
import ActivitySummary    from '../components/ActivitySummary'
import { useProfile }     from '../hooks/useProfile'

const TABS = [
  { key: 'info',     label: 'Mi información' },
  { key: 'password', label: 'Cambiar contraseña' },
  { key: 'perms',    label: 'Mis permisos' },
]

const ProfilePage = () => {
  const [activeTab, setActiveTab] = useState('info')
  const { profile, loading, form, save, saving } = useProfile()

  if (loading) return <PageWrapper><SkeletonCard lines={5} /></PageWrapper>

  if (!profile) return (
    <PageWrapper>
      <p className="text-sm text-danger-main dark:text-red-400">No se pudo cargar el perfil</p>
    </PageWrapper>
  )

  return (
    <PageWrapper>
      <PageHeader title="Mi perfil" description="Gestiona tu información personal" />

      <div className="flex flex-col gap-5">
        {/* Header con avatar */}
        <div className="card p-5">
          <ProfileHeader profile={profile} />
        </div>

        {/* Actividad */}
        <ActivitySummary profile={profile} />

        {/* Tabs */}
        <Tabs tabs={TABS} active={activeTab} onChange={setActiveTab} />

        <div className="card p-5 max-w-xl">
          <TabPanel activeKey={activeTab} tabKey="info">
            <ProfileInfoForm form={form} onSave={save} saving={saving} />
          </TabPanel>

          <TabPanel activeKey={activeTab} tabKey="password">
            <ChangePasswordForm />
          </TabPanel>
        </div>

        <TabPanel activeKey={activeTab} tabKey="perms">
          <div className="card p-5 max-w-xl">
            <PermissionsView profile={profile} />
          </div>
        </TabPanel>
      </div>
    </PageWrapper>
  )
}

export default ProfilePage