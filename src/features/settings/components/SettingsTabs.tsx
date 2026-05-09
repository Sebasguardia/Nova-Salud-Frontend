import Tabs from '@/components/ui/Tabs'

const TABS = [
  { key: 'general',   label: 'General' },
  { key: 'tax',       label: 'Impuestos y puntos' },
  { key: 'discounts', label: 'Descuentos' },
]

interface Props {
  active:   string
  onChange: (key: string) => void
}

const SettingsTabs = ({ active, onChange }: Props) => (
  <Tabs tabs={TABS} active={active} onChange={onChange} />
)

export { TABS }
export default SettingsTabs