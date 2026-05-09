import { useState } from 'react'
import { ShoppingCart, Plus, Minus, Trash2, CheckCircle } from 'lucide-react'
import { motion, AnimatePresence } from 'motion/react'
import { isAxiosError } from 'axios'
import toast from 'react-hot-toast'
import apiClient from '@/libs/axios'
import { ENDPOINTS } from '@/constants/api.endpoints'
import { useDebounce } from '@/hooks/useDebounce'
import { formatAmount } from '@/utils/formatCurrency'
import { cn } from '@/utils/cn'
import GlassInput from '@/components/ui/GlassInput'
import Button     from '@/components/ui/Button'
import EmptyState from '@/components/feedback/EmptyState'
import Spinner    from '@/components/feedback/Spinner'

interface Product {
  id:           string
  commercialName: string
  sku:          string
  salePrice:    number
  currentStock: number
}

interface CartItem extends Product {
  quantity: number
}

const QuickSalePanel = () => {
  const [query,   setQuery]   = useState('')
  const [results, setResults] = useState<Product[]>([])
  const [searching, setSearching] = useState(false)
  const [cart,    setCart]    = useState<CartItem[]>([])
  const [loading, setLoading] = useState(false)
  const [done,    setDone]    = useState(false)

  const debouncedQuery = useDebounce(query, 350)

  // Buscar productos
  const searchProducts = async (q: string) => {
    if (!q || q.length < 2) { setResults([]); return }
    try {
      setSearching(true)
      const res = await apiClient.get(
        `${ENDPOINTS.PRODUCTS.BASE}?search=${encodeURIComponent(q)}&limit=6`,
      )
      setResults(res.data.data ?? [])
    } catch {
      setResults([])
    } finally {
      setSearching(false)
    }
  }

  // Ejecutar búsqueda cuando cambia el debounce
  useState(() => {
    searchProducts(debouncedQuery)
  })

  const handleFocus = () => {
    if (debouncedQuery.length >= 2) searchProducts(debouncedQuery)
  }

  const addToCart = (product: Product) => {
    setCart((prev) => {
      const exists = prev.find((i) => i.id === product.id)
      if (exists) {
        return prev.map((i) =>
          i.id === product.id && i.quantity < i.currentStock
            ? { ...i, quantity: i.quantity + 1 }
            : i,
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
    setQuery('')
    setResults([])
  }

  const updateQty = (id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) => i.id === id ? { ...i, quantity: i.quantity + delta } : i)
        .filter((i) => i.quantity > 0),
    )
  }

  const removeItem = (id: string) => setCart((prev) => prev.filter((i) => i.id !== id))

  const total = cart.reduce((s, i) => s + i.salePrice * i.quantity, 0)

  const confirmSale = async () => {
    if (cart.length === 0) return
    try {
      setLoading(true)
      await apiClient.post(ENDPOINTS.SALES.BASE, {
        items: cart.map((i) => ({ productId: i.id, quantity: i.quantity })),
      })
      setDone(true)
      setCart([])
      toast.success('¡Venta registrada!')
      setTimeout(() => setDone(false), 2500)
    } catch (err) {
      const msg = isAxiosError(err)
        ? (err.response?.data?.message ?? 'Error al registrar la venta')
        : 'Error al registrar la venta'
      toast.error(msg)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="flex flex-col gap-4 h-full">
      {/* Header */}
      <div className="flex items-center gap-2">
        <ShoppingCart size={16} className="text-amber-main dark:text-amber-gold" />
        <p className="text-sm font-medium text-light-text dark:text-dark-text">
          Venta rápida
        </p>
      </div>

      {/* Search */}
      <GlassInput
        value={query}
        onChange={(v) => { setQuery(v); searchProducts(v) }}
        placeholder="Buscar producto por nombre o SKU..."
        loading={searching}
        onFocus={handleFocus}
        results={
          results.length > 0 ? (
            <div className="flex flex-col py-1">
              {results.map((p) => (
                <button
                  key={p.id}
                  onClick={() => addToCart(p)}
                  className="flex items-center justify-between px-4 py-2.5 hover:bg-black/3 dark:hover:bg-white/5 transition-colors text-left"
                >
                  <div className="flex flex-col">
                    <span className="text-sm text-light-text dark:text-dark-text">
                      {p.commercialName}
                    </span>
                    <span className="text-[10px] font-mono text-light-muted dark:text-dark-muted">
                      {p.sku}
                    </span>
                  </div>
                  <div className="flex flex-col items-end ml-4">
                    <span className="text-sm font-medium text-amber-main dark:text-amber-gold">
                      {formatAmount(p.salePrice)}
                    </span>
                    <span className="text-[10px] text-light-muted dark:text-dark-muted">
                      Stock: {p.currentStock}
                    </span>
                  </div>
                </button>
              ))}
            </div>
          ) : query.length >= 2 && !searching ? (
            <p className="text-xs text-center text-light-muted dark:text-dark-muted py-3 px-4">
              Sin resultados para "{query}"
            </p>
          ) : undefined
        }
      />

      {/* Cart */}
      <div className="flex-1 min-h-0 overflow-y-auto">
        <AnimatePresence initial={false}>
          {cart.length === 0 ? (
            <EmptyState
              icon={ShoppingCart}
              title="Carrito vacío"
              description="Busca un producto para añadirlo"
              className="py-6"
            />
          ) : (
            <div className="flex flex-col gap-2">
              {cart.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, x: -16 }}
                  transition={{ duration: 0.2 }}
                  className="flex items-center gap-3 p-2.5 rounded-xl bg-black/2 dark:bg-white/3"
                >
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-medium text-light-text dark:text-dark-text truncate">
                      {item.commercialName}
                    </p>
                    <p className="text-[10px] text-light-muted dark:text-dark-muted">
                      {formatAmount(item.salePrice)} c/u
                    </p>
                  </div>

                  {/* Qty controls */}
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <button
                      onClick={() => updateQty(item.id, -1)}
                      aria-label="Reducir cantidad"
                      className="w-6 h-6 rounded-md bg-black/5 dark:bg-white/8 flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/12 transition-colors"
                    >
                      <Minus size={10} />
                    </button>
                    <span className="text-sm font-medium text-light-text dark:text-dark-text w-5 text-center tabular-nums">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQty(item.id, 1)}
                      disabled={item.quantity >= item.currentStock}
                      aria-label="Aumentar cantidad"
                      className="w-6 h-6 rounded-md bg-black/5 dark:bg-white/8 flex items-center justify-center hover:bg-black/10 dark:hover:bg-white/12 transition-colors disabled:opacity-40"
                    >
                      <Plus size={10} />
                    </button>
                  </div>

                  {/* Subtotal */}
                  <span className="text-xs font-medium text-amber-main dark:text-amber-gold w-16 text-right flex-shrink-0 tabular-nums">
                    {formatAmount(item.salePrice * item.quantity)}
                  </span>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(item.id)}
                    aria-label="Eliminar producto"
                    className="text-light-muted dark:text-dark-muted hover:text-danger-main dark:hover:text-red-400 transition-colors flex-shrink-0"
                  >
                    <Trash2 size={13} />
                  </button>
                </motion.div>
              ))}
            </div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer */}
      <AnimatePresence>
        {cart.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 10 }}
            className="flex items-center justify-between pt-3 border-t border-black/8 dark:border-white/8"
          >
            <div>
              <p className="text-xs text-light-muted dark:text-dark-muted">Total</p>
              <p className="text-lg font-semibold text-light-text dark:text-dark-text tabular-nums">
                {formatAmount(total)}
              </p>
            </div>
            <Button
              onClick={confirmSale}
              loading={loading}
              icon={done ? CheckCircle : undefined}
              className={cn(done && 'bg-success-main dark:bg-green-600')}
            >
              {done ? 'Registrada' : 'Confirmar venta'}
            </Button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}

export default QuickSalePanel