import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { useAuthStore }   from '@/stores/auth.store'
import ProtectedRoute     from './ProtectedRoute'
import PermissionRoute    from './PermissionRoute'
import AppLayout          from '@/components/layout/AppLayout'

import LoginPage          from '@/features/auth/pages/LoginPage'
import ChangePasswordPage from '@/features/auth/pages/ChangePasswordPage'
import DashboardPage      from '@/features/dashboard/pages/DashboardPage'
import InventoryPage      from '@/features/inventory/pages/InventoryPage'
import SalesPage          from '@/features/sales/pages/SalesPage'
import SaleHistoryPage    from '@/features/sales/pages/SaleHistoryPage'
import SaleDetailPage     from '@/features/sales/pages/SaleDetailPage'
import ClientsPage        from '@/features/clients/pages/ClientsPage'
import ClientDetailPage   from '@/features/clients/pages/ClientDetailPage'
import ReportsPage        from '@/features/reports/pages/ReportsPage'
import AuditPage          from '@/features/audit/pages/AuditPage'
import UsersPage          from '@/features/users/pages/UsersPage'
import UserFormPage       from '@/features/users/pages/UserFormPage'
import SettingsPage       from '@/features/settings/pages/SettingsPage'
import ProfilePage        from '@/features/profile/pages/ProfilePage'
import NotFound           from '@/components/feedback/NotFound'

const AppRouter = () => {
  const isAuthenticated = useAuthStore((s) => s.isAuthenticated)

  return (
    <BrowserRouter>
      <Routes>

        {/* ── Públicas ── */}
        <Route
          path="/login"
          element={isAuthenticated ? <Navigate to="/" replace /> : <LoginPage />}
        />
        <Route
          path="/change-password"
          element={<ProtectedRoute><ChangePasswordPage /></ProtectedRoute>}
        />

        {/* ── Protegidas ── */}
        <Route path="/" element={<ProtectedRoute><AppLayout /></ProtectedRoute>}>

          <Route
            index
            element={<PermissionRoute module="dashboard"><DashboardPage /></PermissionRoute>}
          />

          {/* Inventory */}
          <Route path="inventory"
            element={<PermissionRoute module="inventory"><InventoryPage /></PermissionRoute>}
          />

          {/* Sales */}
          <Route path="sales"
            element={<PermissionRoute module="sales"><SalesPage /></PermissionRoute>}
          />
          <Route path="sales/history"
            element={<PermissionRoute module="sales"><SaleHistoryPage /></PermissionRoute>}
          />
          <Route path="sales/:id"
            element={<PermissionRoute module="sales"><SaleDetailPage /></PermissionRoute>}
          />

          {/* Clients */}
          <Route path="clients"
            element={<PermissionRoute module="clients"><ClientsPage /></PermissionRoute>}
          />
          <Route path="clients/:id"
            element={<PermissionRoute module="clients"><ClientDetailPage /></PermissionRoute>}
          />

          {/* Reports */}
          <Route path="reports"
            element={<PermissionRoute module="reports"><ReportsPage /></PermissionRoute>}
          />

          {/* Audit */}
          <Route path="audit"
            element={<PermissionRoute module="audit"><AuditPage /></PermissionRoute>}
          />

          {/* Users */}
          <Route path="users"
            element={<PermissionRoute module="users"><UsersPage /></PermissionRoute>}
          />
          <Route path="users/new"
            element={<PermissionRoute module="users"><UserFormPage /></PermissionRoute>}
          />

          {/* Settings */}
          <Route path="settings"
            element={<PermissionRoute module="settings"><SettingsPage /></PermissionRoute>}
          />

          {/* Profile — accesible para todos */}
          <Route path="profile" element={<ProfilePage />} />

        </Route>

        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter