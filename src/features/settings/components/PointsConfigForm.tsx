import TaxConfigForm from './TaxConfigForm'
import type { SystemSettings } from '../types/settings.types'

interface Props {
  settings: SystemSettings | null
  onSave:   (v: Record<string, string>) => void
  saving:   boolean
}

const PointsConfigForm = ({ settings, onSave, saving }: Props) => (
  <TaxConfigForm settings={settings} onSave={onSave} saving={saving} />
)

export default PointsConfigForm