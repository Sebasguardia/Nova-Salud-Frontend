import Select from '@/components/ui/Select'
import { DISCOUNT_TYPE_OPTIONS } from '../constants/settings.constants'
import type { DiscountType } from '../types/settings.types'

interface Props {
  value:    string
  onChange: (v: DiscountType) => void
  error?:   string
}

const DiscountTypeSelector = ({ value, onChange, error }: Props) => (
  <Select
    label="Tipo de descuento *"
    options={DISCOUNT_TYPE_OPTIONS}
    placeholder="Selecciona tipo"
    value={value}
    onChange={(e) => onChange(e.target.value as DiscountType)}
    error={error}
  />
)

export default DiscountTypeSelector