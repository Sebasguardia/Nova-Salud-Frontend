import { Outlet } from 'react-router-dom'
import Sidebar         from './Sidebar'
import Header          from './Header'
import BackgroundBlobs from './BackgroundBlobs'
import ErrorBoundary   from '@/components/feedback/ErrorBoundary'

const AppLayout = () => (
  <div className="flex h-screen overflow-hidden relative">
    <BackgroundBlobs />
    <Sidebar />
    <div className="flex flex-col flex-1 overflow-hidden min-w-0">
      <Header />
      <ErrorBoundary>
        <Outlet />
      </ErrorBoundary>
    </div>
  </div>
)

export default AppLayout