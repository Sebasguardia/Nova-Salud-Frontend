import { ChevronLeft, ChevronRight } from 'lucide-react'
import { cn } from '@/utils/cn'

interface PaginationProps {
  currentPage:  number
  totalPages:   number
  onPageChange: (page: number) => void
  className?:   string
}

const Pagination = ({ currentPage, totalPages, onPageChange, className }: PaginationProps) => {
  if (totalPages <= 1) return null

  const pages: (number | '...')[] = []
  if (totalPages <= 7) {
    for (let i = 1; i <= totalPages; i++) pages.push(i)
  } else {
    pages.push(1)
    if (currentPage > 3) pages.push('...')
    for (let i = Math.max(2, currentPage - 1); i <= Math.min(totalPages - 1, currentPage + 1); i++) pages.push(i)
    if (currentPage < totalPages - 2) pages.push('...')
    pages.push(totalPages)
  }

  const btnBase = 'w-8 h-8 flex items-center justify-center rounded-lg text-sm transition-all'

  return (
    <div className={cn('flex items-center gap-1', className)}>
      <button
        title="Página anterior"
        aria-label="Página anterior"
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        className={cn(btnBase, 'disabled:opacity-40 text-light-muted dark:text-dark-muted hover:bg-black/5 dark:hover:bg-white/8')}
      >
        <ChevronLeft size={15} />
      </button>

      {pages.map((p, i) =>
        p === '...' ? (
          <span key={`dots-${i}`} className="w-8 h-8 flex items-center justify-center text-sm text-light-muted dark:text-dark-muted">
            …
          </span>
        ) : (
          <button
            key={p}
            aria-label={`Página ${p}`}
            onClick={() => onPageChange(p)}
            className={cn(
              btnBase,
              p === currentPage
                ? 'bg-light-nav text-light-bg dark:bg-amber-gold dark:text-[#0E0E0E] font-medium'
                : 'text-light-muted dark:text-dark-muted hover:bg-black/5 dark:hover:bg-white/8',
            )}
          >
            {p}
          </button>
        ),
      )}

      <button
        title="Página siguiente"
        aria-label="Página siguiente"
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        className={cn(btnBase, 'disabled:opacity-40 text-light-muted dark:text-dark-muted hover:bg-black/5 dark:hover:bg-white/8')}
      >
        <ChevronRight size={15} />
      </button>
    </div>
  )
}

export default Pagination