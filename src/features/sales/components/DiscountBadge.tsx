import { Tag } from 'lucide-react'

interface Props { label: string }

const DiscountBadge = ({ label }: Props) => (
  <span className="inline-flex items-center gap-1 text-[10px] font-medium text-success-main dark:text-green-400 bg-success-light dark:bg-green-900/20 px-2 py-0.5 rounded-full">
    <Tag size={9} />
    {label}
  </span>
)

export default DiscountBadge