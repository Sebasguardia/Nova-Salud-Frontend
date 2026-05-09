import { useState } from 'react'

export const usePagination = (initialLimit = 20) => {
  const [page,  setPage]  = useState(1)
  const [limit, setLimit] = useState(initialLimit)

  const goToPage = (p: number) => setPage(p)
  const reset    = ()          => setPage(1)

  return { page, limit, setPage: goToPage, setLimit, reset }
}