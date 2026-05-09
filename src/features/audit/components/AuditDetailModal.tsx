import { useState, useEffect } from 'react'
import Modal           from '@/components/ui/Modal'
import Spinner         from '@/components/feedback/Spinner'
import AuditModuleBadge from './AuditModuleBadge'
import AuditActionBadge from './AuditActionBadge'
import BeforeAfterDiff  from './BeforeAfterDiff'
import { formatDateTime } from '@/utils/formatDate'
import { auditService }   from '../services/audit.service'
import type { AuditEntry } from '../types/audit.types'

interface Props {
  logId:   string | null
  onClose: () => void
}

const AuditDetailModal = ({ logId, onClose }: Props) => {
  const [log,     setLog]     = useState<AuditEntry | null>(null)
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    if (!logId) { setLog(null); return }
    const fetch = async () => {
      try {
        setLoading(true)
        const data = await auditService.getById(logId)
        setLog(data)
      } catch { setLog(null) }
      finally  { setLoading(false) }
    }
    fetch()
  }, [logId])

  return (
    <Modal isOpen={!!logId} onClose={onClose} title="Detalle del log" size="lg">
      {loading ? (
        <div className="flex justify-center py-8"><Spinner /></div>
      ) : log ? (
        <div className="flex flex-col gap-4 max-h-[65vh] overflow-y-auto pr-1">
          {/* Meta */}
          <div className="grid grid-cols-2 gap-3 text-xs">
            <div><p className="text-light-muted dark:text-dark-muted">Usuario</p>
              <p className="font-medium">{log.user.firstName} {log.user.lastName}</p></div>
            <div><p className="text-light-muted dark:text-dark-muted">Fecha</p>
              <p className="font-medium">{formatDateTime(log.createdAt)}</p></div>
            <div><p className="text-light-muted dark:text-dark-muted mb-1">Módulo</p>
              <AuditModuleBadge module={log.module} /></div>
            <div><p className="text-light-muted dark:text-dark-muted mb-1">Acción</p>
              <AuditActionBadge action={log.action} /></div>
            {log.entityName && (
              <div className="col-span-2">
                <p className="text-light-muted dark:text-dark-muted">Registro afectado</p>
                <p className="font-medium">{log.entityName}</p>
              </div>
            )}
            <div className="col-span-2">
              <p className="text-light-muted dark:text-dark-muted">Descripción</p>
              <p className="font-medium">{log.description}</p>
            </div>
          </div>

          {/* Diff */}
          {(log.before || log.after) && (
            <div className="border-t border-black/8 dark:border-white/8 pt-4">
              <BeforeAfterDiff before={log.before} after={log.after} />
            </div>
          )}
        </div>
      ) : (
        <p className="text-sm text-light-muted dark:text-dark-muted text-center py-4">
          No se pudo cargar el log
        </p>
      )}
    </Modal>
  )
}

export default AuditDetailModal