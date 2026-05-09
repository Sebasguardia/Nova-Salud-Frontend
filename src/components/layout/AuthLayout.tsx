import BackgroundBlobs from './BackgroundBlobs'

const AuthLayout = ({ children }: { children: React.ReactNode }) => (
  <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden">
    <BackgroundBlobs />
    <div className="w-full max-w-sm z-10">{children}</div>
  </div>
)

export default AuthLayout