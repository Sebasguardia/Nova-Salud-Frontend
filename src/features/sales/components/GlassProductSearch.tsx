import GlassInput      from '@/components/ui/GlassInput'
import SearchResultItem from './SearchResultItem'
import { useProductSearch } from '../hooks/useProductSearch'
import { useCartStore }     from '../stores/cart.store'
import type { CartItemUI }  from '../types/sales.types'

const GlassProductSearch = () => {
  const { query, setQuery, results, searching, clearSearch } = useProductSearch()
  const addItem = useCartStore((s) => s.addItem)

  const handleSelect = (product: CartItemUI) => {
    addItem(product)
    clearSearch()
  }

  return (
    <GlassInput
      value={query}
      onChange={setQuery}
      placeholder="Buscar por nombre, SKU o código de barras..."
      loading={searching}
      results={
        results.length > 0 ? (
          <div className="flex flex-col py-1">
            {results.map((p) => (
              <SearchResultItem key={p.productId} product={p} onSelect={handleSelect} />
            ))}
          </div>
        ) : query.length >= 2 && !searching ? (
          <p className="text-xs text-center text-light-muted dark:text-dark-muted py-3 px-4">
            Sin resultados para "{query}"
          </p>
        ) : undefined
      }
    />
  )
}

export default GlassProductSearch