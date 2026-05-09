export const PASSWORD_MIN_LENGTH = 8

export const PASSWORD_RULES = {
  minLength:   PASSWORD_MIN_LENGTH,
  requireUpper: true,
  requireNumber: true,
}

export const PASSWORD_STRENGTH_LABELS = {
  0: 'Muy débil',
  1: 'Débil',
  2: 'Regular',
  3: 'Buena',
  4: 'Fuerte',
} as const