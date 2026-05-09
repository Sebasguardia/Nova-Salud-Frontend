import { ShoppingCart } from 'lucide-react'
import EmptyState from '@/components/feedback/EmptyState'

const CartEmptyState = () => (
  <EmptyState
    icon={ShoppingCart}
    title="Carrito vacío"
    description="Usa el buscador para añadir productos a la venta"
    className="py-10"
  />
)

export default CartEmptyState