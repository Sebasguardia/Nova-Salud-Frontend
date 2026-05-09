import { useState } from 'react'
import PageWrapper from '@/components/layout/PageWrapper'
import Modal       from '@/components/ui/Modal'
import InventoryHeader      from '../components/InventoryHeader'
import FiltersBar           from '../components/FiltersBar'
import ProductTable         from '../components/ProductTable'
import ProductForm          from '../components/ProductForm'
import ProductDetailDrawer  from '../components/ProductDetailDrawer'
import DeleteProductModal   from '../components/DeleteProductModal'
import ExpiryWarningBanner  from '../components/ExpiryWarningBanner'
import LowStockAlert        from '../components/LowStockAlert'
import { useProducts }      from '../hooks/useProducts'
import { useDeleteProduct } from '../hooks/useDeleteProduct'
import { useInventoryStore } from '../stores/inventory.store'
import type { Product } from '../types/inventory.types'

const InventoryPage = () => {
  const [formOpen,     setFormOpen]     = useState(false)
  const [editProduct,  setEditProduct]  = useState<Product | null>(null)
  const [viewProduct,  setViewProduct]  = useState<Product | null>(null)

  const { total } = useInventoryStore()
  const { loading, refetch } = useProducts()

  const {
    productToDelete, confirmDelete, cancelDelete,
    deleteProduct, loading: deleting,
  } = useDeleteProduct(refetch)

  const handleNew = () => { setEditProduct(null); setFormOpen(true) }
  const handleEdit = (p: Product) => { setEditProduct(p); setFormOpen(true) }

  const handleFormSuccess = () => {
    setFormOpen(false)
    setEditProduct(null)
    refetch()
  }

  return (
    <PageWrapper>
      <div className="flex flex-col gap-4">
        <InventoryHeader total={total} onNew={handleNew} />

        {/* Alertas */}
        <LowStockAlert />
        <ExpiryWarningBanner />

        {/* Filtros */}
        <FiltersBar />

        {/* Tabla */}
        <ProductTable
          loading={loading}
          onView={setViewProduct}
          onEdit={handleEdit}
          onDelete={confirmDelete}
        />
      </div>

      {/* Modal formulario */}
      <Modal
        isOpen={formOpen}
        onClose={() => { setFormOpen(false); setEditProduct(null) }}
        title={editProduct ? 'Editar producto' : 'Nuevo producto'}
        size="xl"
      >
        <div className="max-h-[70vh] overflow-y-auto pr-1">
          <ProductForm
            product={editProduct}
            onSuccess={handleFormSuccess}
            onCancel={() => { setFormOpen(false); setEditProduct(null) }}
          />
        </div>
      </Modal>

      {/* Drawer detalle */}
      <ProductDetailDrawer
        product={viewProduct}
        onClose={() => setViewProduct(null)}
      />

      {/* Confirm eliminar */}
      <DeleteProductModal
        product={productToDelete}
        onConfirm={deleteProduct}
        onClose={cancelDelete}
        loading={deleting}
      />
    </PageWrapper>
  )
}

export default InventoryPage