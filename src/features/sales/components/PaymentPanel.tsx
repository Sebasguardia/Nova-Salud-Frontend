import { useState } from 'react'
import Button           from '@/components/ui/Button'
import SaleSummary      from './SaleSummary'
import PointsRedeemPanel from './PointsRedeemPanel'
import ConfirmSaleModal  from './ConfirmSaleModal'
import ReceiptPreview    from './ReceiptPreview'
import { useCart }       from '../hooks/useCart'
import { useSale }       from '../hooks/useSale'

const PaymentPanel = () => {
  const [confirmOpen, setConfirmOpen] = useState(false)
  const { isEmpty } = useCart()
  const { loading, lastSale, showReceipt, setShowReceipt, confirmSale } = useSale()

  const handleConfirm = async (notes?: string) => {
    setConfirmOpen(false)
    await confirmSale(notes)
  }

  if (showReceipt && lastSale) {
    return (
      <ReceiptPreview
        sale={lastSale}
        onNewSale={() => setShowReceipt(false)}
      />
    )
  }

  return (
    <div className="flex flex-col gap-3">
      <PointsRedeemPanel />
      <SaleSummary />
      <Button
        fullWidth
        disabled={isEmpty}
        loading={loading}
        onClick={() => setConfirmOpen(true)}
      >
        Cobrar
      </Button>

      <ConfirmSaleModal
        isOpen={confirmOpen}
        onClose={() => setConfirmOpen(false)}
        onConfirm={handleConfirm}
        loading={loading}
      />
    </div>
  )
}

export default PaymentPanel