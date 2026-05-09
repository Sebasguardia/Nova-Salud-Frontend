export const getPasswordStrength = (password: string): number => {
  if (!password) return 0
  let score = 0
  if (password.length >= 8)            score++
  if (password.length >= 12)           score++
  if (/[A-Z]/.test(password))          score++
  if (/[0-9]/.test(password))          score++
  if (/[^A-Za-z0-9]/.test(password))  score++
  return Math.min(4, score)
}

export const strengthColor = (score: number): string => {
  if (score <= 1) return 'bg-danger-main'
  if (score === 2) return 'bg-warning-main'
  if (score === 3) return 'bg-amber-main'
  return 'bg-success-main'
}

export const strengthLabel = (score: number): string => {
  const labels = ['', 'Débil', 'Regular', 'Buena', 'Fuerte']
  return labels[score] ?? ''
}