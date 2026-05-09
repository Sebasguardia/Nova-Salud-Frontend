import { useNavigate }  from 'react-router-dom'
import { LogOut, Sun, Moon } from 'lucide-react'
import { useAuthStore } from '@/stores/auth.store'
import { useTheme }     from '@/hooks/useTheme'
import { ROUTES }       from '@/constants/routes'
import Avatar           from '@/components/ui/Avatar'
import IconButton       from '@/components/ui/IconButton'
import Dropdown         from '@/components/ui/Dropdown'
import DropdownItem     from '@/components/ui/DropdownItem'
import AlertsBell       from './AlertsBell'

const Header = () => {
  const { user, logout }     = useAuthStore()
  const { isDark, toggleTheme } = useTheme()
  const navigate             = useNavigate()

  const handleLogout = () => {
    logout()
    navigate(ROUTES.LOGIN)
  }

  const fullName = user ? `${user.firstName} ${user.lastName}` : 'Usuario'

  return (
    <header className="h-14 flex items-center justify-between px-5
      border-b border-black/8 dark:border-white/8
      bg-light-bg/80 dark:bg-dark-bg/80 backdrop-blur-sm
      flex-shrink-0 z-20"
    >
      {/* Left — greeting */}
      <div className="flex flex-col justify-center">
        <p className="text-xs text-light-muted dark:text-dark-muted leading-none">
          Bienvenido de vuelta
        </p>
        <p className="text-sm font-medium text-light-text dark:text-dark-text leading-tight mt-0.5">
          {fullName}
        </p>
      </div>

      {/* Right — actions */}
      <div className="flex items-center gap-2">
        {/* Theme toggle */}
        <IconButton
          icon={isDark ? Sun : Moon}
          tooltip={isDark ? 'Modo claro' : 'Modo oscuro'}
          onClick={toggleTheme}
        />

        {/* Alerts bell */}
        <AlertsBell />

        {/* User menu */}
        <Dropdown
          align="right"
          trigger={
            <button className="flex items-center gap-2 px-2 py-1.5 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors">
              <Avatar name={fullName} size="sm" />
              {user && (
                <div className="hidden md:flex flex-col items-start">
                  <span className="text-xs font-medium text-light-text dark:text-dark-text leading-none">
                    {fullName}
                  </span>
                  <span className="text-[10px] text-light-muted dark:text-dark-muted mt-0.5">
                    {user.role === 'ADMIN' ? 'Administrador' : 'Usuario'}
                  </span>
                </div>
              )}
            </button>
          }
        >
          <DropdownItem
            label="Cerrar sesión"
            icon={LogOut}
            danger
            onClick={handleLogout}
          />
        </Dropdown>
      </div>
    </header>
  )
}

export default Header