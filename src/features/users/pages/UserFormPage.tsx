import { useNavigate } from 'react-router-dom'
import PageWrapper from '@/components/layout/PageWrapper'
import PageHeader  from '@/components/layout/PageHeader'
import Button      from '@/components/ui/Button'
import { ArrowLeft } from 'lucide-react'
import UserForm from '../components/UserForm'

const UserFormPage = () => {
  const navigate = useNavigate()

  return (
    <PageWrapper>
      <PageHeader
        title="Nuevo usuario"
        actions={
          <Button variant="secondary" size="sm" icon={ArrowLeft} onClick={() => navigate('/users')}>
            Volver
          </Button>
        }
      />
      <div className="card p-6 max-w-2xl">
        <UserForm
          onSuccess={() => navigate('/users')}
          onCancel={() => navigate('/users')}
        />
      </div>
    </PageWrapper>
  )
}

export default UserFormPage