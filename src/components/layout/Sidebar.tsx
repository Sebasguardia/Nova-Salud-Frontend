import { motion } from 'motion/react'
import {
  LayoutDashboard, ShoppingCart, Users, Package,
  FileText, ClipboardList, Settings, UserCog,
  User, ChevronLeft, ChevronRight,
} from 'lucide-react'
import { useUIStore }   from '@/stores/ui.store'
import { useAuthStore } from '@/stores/auth.store'
import { ROUTES }       from '@/constants/routes'
import SidebarItem      from './SidebarItem'
import SidebarGroup     from './SidebarGroup'

const NAV_ITEMS = [
  { to: ROUTES.DASHBOARD, icon: LayoutDashboard, label: 'Dashboard',     module: 'dashboard' },
  { to: ROUTES.SALES,     icon: ShoppingCart,    label: 'Ventas',        module: 'sales' },
  { to: ROUTES.CLIENTS,   icon: Users,           label: 'Clientes',      module: 'clients' },
  { to: ROUTES.REPORTS,   icon: FileText,        label: 'Reportes',      module: 'reports' },
]

const ADMIN_ITEMS = [
  { to: ROUTES.INVENTORY, icon: Package,       label: 'Inventario',    module: 'inventory' },
  { to: ROUTES.USERS,     icon: UserCog,       label: 'Usuarios',      module: 'users' },
  { to: ROUTES.AUDIT,     icon: ClipboardList, label: 'Auditoría',     module: 'audit' },
  { to: ROUTES.SETTINGS,  icon: Settings,      label: 'Configuración', module: 'settings' },
]

const Sidebar = () => {
  const { sidebarOpen, toggleSidebar } = useUIStore()
  const hasPermission = useAuthStore((s) => s.hasPermission)

  const visibleAdmin = ADMIN_ITEMS.filter((item) =>
    hasPermission(item.module, 'canAccess'),
  )

  return (
    <motion.aside
      animate={{ width: sidebarOpen ? 220 : 60 }}
      transition={{ duration: 0.25, ease: 'easeInOut' }}
      className="sidebar-bg flex flex-col flex-shrink-0 overflow-hidden relative z-10"
    >
      {/* Logo */}
      <div className="flex items-center h-14 px-3 border-b border-black/8 dark:border-white/8 flex-shrink-0">
        <div className="w-8 h-8 rounded-lg bg-amber-main dark:bg-amber-gold flex items-center justify-center flex-shrink-0">
          <span className="text-white dark:text-[#0E0E0E] font-bold text-sm">B</span>
        </div>
        {sidebarOpen && (
          <motion.span
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="ml-2.5 font-semibold text-sm text-light-text dark:text-dark-text truncate"
          >
            BoticaSystem
          </motion.span>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto overflow-x-hidden py-3 px-2 flex flex-col gap-4">
        <SidebarGroup label="Principal">
          {NAV_ITEMS.filter((item) => hasPermission(item.module, 'canAccess')).map((item) => (
            <SidebarItem key={item.to} to={item.to} icon={item.icon} label={item.label} />
          ))}
        </SidebarGroup>

        {visibleAdmin.length > 0 && (
          <SidebarGroup label="Administración">
            {visibleAdmin.map((item) => (
              <SidebarItem key={item.to} to={item.to} icon={item.icon} label={item.label} />
            ))}
          </SidebarGroup>
        )}

        <div className="mt-auto">
          <SidebarGroup label="Cuenta">
            <SidebarItem to={ROUTES.PROFILE} icon={User} label="Mi perfil" />
          </SidebarGroup>
        </div>
      </nav>

      {/* Toggle */}
      <button
        onClick={toggleSidebar}
        aria-label={sidebarOpen ? 'Colapsar menú' : 'Expandir menú'}
        className="absolute -right-3 top-16 w-6 h-6 rounded-full
          bg-white dark:bg-[#1a1a1a]
          border border-black/10 dark:border-white/10
          flex items-center justify-center shadow-sm
          text-light-muted dark:text-dark-muted transition-shadow z-20"
      >
        {sidebarOpen ? <ChevronLeft size={11} /> : <ChevronRight size={11} />}
      </button>
    </motion.aside>
  )
}

export default Sidebar