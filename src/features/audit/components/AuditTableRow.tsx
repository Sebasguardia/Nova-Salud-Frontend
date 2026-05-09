import { Eye }          from 'lucide-react'
import { formatDateTime } from '@/utils/formatDate'
import IconButton        from '@/components/ui/IconButton'
import AuditModuleBadge  from './AuditModuleBadge'
import AuditActionBadge  from './AuditActionBadge'
import type { AuditEntry } from '../types/audit.types'

interface Props {
  log:    AuditEntry
  onView: (id: string) => void
}

const AuditTableRow = ({ log, onView }: Props) => (
  <tr>
    <td className="px-4 py-3">
      <span className="text-xs text-light-muted dark:text-dark-muted whitespace-nowrap">
        {formatDateTime(log.createdAt)}
      </span>
    </td>
    <td className="px-4 py-3">
      <div>
        <p className="text-xs font-medium text-light-text dark:text-dark-text">
          {log.user.firstName} {log.user.lastName}
        </p>
        <p className="text-[10px] text-light-muted dark:text-dark-muted">{log.user.email}</p>
      </div>
    </td>
    <td className="px-4 py-3"><AuditModuleBadge module={log.module} /></td>
    <td className="px-4 py-3"><AuditActionBadge action={log.action} /></td>
    <td className="px-4 py-3">
      <p className="text-xs text-light-muted dark:text-dark-muted max-w-xs truncate">
        {log.description}
      </p>
    </td>
    <td className="px-4 py-3">
      <IconButton icon={Eye} size="sm" tooltip="Ver detalle" onClick={() => onView(log.id)} />
    </td>
  </tr>
)

export default AuditTableRow