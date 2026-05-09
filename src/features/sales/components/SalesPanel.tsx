import GlassProductSearch from './GlassProductSearch'
import ClientSearchInput  from './ClientSearchInput'
import SaleCart           from './SaleCart'
import PaymentPanel       from './PaymentPanel'
import Divider            from '@/components/ui/Divider'

const SalesPanel = () => (
  <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-5 h-full">
    {/* Left — carrito */}
    <div className="flex flex-col gap-4">
      <GlassProductSearch />
      <Divider label="Productos en la venta" />
      <SaleCart />
    </div>

    {/* Right — resumen y pago */}
    <div className="flex flex-col gap-4">
      <div>
        <p className="text-xs font-medium text-light-muted dark:text-dark-muted mb-2 uppercase tracking-wide">
          Cliente
        </p>
        <ClientSearchInput />
      </div>
      <Divider />
      <PaymentPanel />
    </div>
  </div>
)

export default SalesPanel