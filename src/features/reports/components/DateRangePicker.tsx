import DatePicker from '@/components/ui/DatePicker'
import Button     from '@/components/ui/Button'
import { Search } from 'lucide-react'
import { useState } from 'react'

interface Props {
  onApply: (start: string, end: string) => void
}

const DateRangePicker = ({ onApply }: Props) => {
  const [start, setStart] = useState('')
  const [end,   setEnd]   = useState('')

  return (
    <div className="flex items-end gap-2 flex-wrap">
      <DatePicker
        label="Desde"
        value={start}
        onChange={(e) => setStart(e.target.value)}
        className="w-36"
      />
      <DatePicker
        label="Hasta"
        value={end}
        onChange={(e) => setEnd(e.target.value)}
        className="w-36"
      />
      <Button
        size="sm"
        icon={Search}
        onClick={() => start && end && onApply(start, end)}
        disabled={!start || !end}
      >
        Aplicar
      </Button>
    </div>
  )
}

export default DateRangePicker