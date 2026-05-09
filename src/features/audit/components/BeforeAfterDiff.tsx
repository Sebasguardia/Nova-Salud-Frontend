interface Props {
  before?: Record<string, unknown> | null
  after?:  Record<string, unknown> | null
}

const JsonView = ({ data, label }: { data: Record<string, unknown>; label: string }) => (
  <div className="flex flex-col gap-1">
    <p className="text-[10px] font-medium text-light-muted dark:text-dark-muted uppercase tracking-wide">
      {label}
    </p>
    <pre className="text-[10px] bg-black/3 dark:bg-white/3 rounded-lg p-3 overflow-auto max-h-40 text-light-text dark:text-dark-text font-mono whitespace-pre-wrap break-all">
      {JSON.stringify(data, null, 2)}
    </pre>
  </div>
)

const BeforeAfterDiff = ({ before, after }: Props) => {
  if (!before && !after) return (
    <p className="text-xs text-light-muted dark:text-dark-muted">Sin datos de cambio disponibles</p>
  )

  return (
    <div className="flex flex-col gap-3">
      {before && <JsonView data={before} label="Estado anterior" />}
      {after  && <JsonView data={after}  label="Estado posterior" />}
    </div>
  )
}

export default BeforeAfterDiff