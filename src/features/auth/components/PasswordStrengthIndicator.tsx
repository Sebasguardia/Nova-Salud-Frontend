import { getPasswordStrength, strengthColor, strengthLabel } from '../utils/session.utils'

interface Props { password: string }

const PasswordStrengthIndicator = ({ password }: Props) => {
  if (!password) return null
  const score = getPasswordStrength(password)

  return (
    <div className="flex flex-col gap-1.5 mt-1">
      <div className="flex gap-1">
        {[1, 2, 3, 4].map((i) => (
          <div
            key={i}
            className={`h-1 flex-1 rounded-full transition-all duration-300 ${
              i <= score ? strengthColor(score) : 'bg-black/8 dark:bg-white/8'
            }`}
          />
        ))}
      </div>
      {score > 0 && (
        <p className="text-xs text-light-muted dark:text-dark-muted">
          Seguridad: <span className="font-medium">{strengthLabel(score)}</span>
        </p>
      )}
    </div>
  )
}

export default PasswordStrengthIndicator;