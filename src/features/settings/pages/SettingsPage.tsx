import { useState }    from 'react'
import PageWrapper     from '@/components/layout/PageWrapper'
import PageHeader      from '@/components/layout/PageHeader'
import TabPanel        from '@/components/ui/TabPanel'
import SettingsTabs    from '../components/SettingsTabs'
import GeneralSettingsForm from '../components/GeneralSettingsForm'
import TaxConfigForm       from '../components/TaxConfigForm'
import DiscountRuleList    from '../components/DiscountRuleList'
import { useSettings }     from '../hooks/useSettings'

const SettingsPage = () => {
  const [activeTab, setActiveTab] = useState('general')
  const { settings, loading, saving, save } = useSettings()

  return (
    <PageWrapper>
      <PageHeader title="Configuración" description="Parámetros generales del sistema" />

      <div className="flex flex-col gap-5">
        <SettingsTabs active={activeTab} onChange={setActiveTab} />

        <div className="card p-5 max-w-2xl">
          <TabPanel activeKey={activeTab} tabKey="general">
            {!loading && (
              <GeneralSettingsForm settings={settings} onSave={save} saving={saving} />
            )}
          </TabPanel>

          <TabPanel activeKey={activeTab} tabKey="tax">
            {!loading && (
              <TaxConfigForm settings={settings} onSave={save} saving={saving} />
            )}
          </TabPanel>
        </div>

        <TabPanel activeKey={activeTab} tabKey="discounts">
          <DiscountRuleList />
        </TabPanel>
      </div>
    </PageWrapper>
  )
}

export default SettingsPage