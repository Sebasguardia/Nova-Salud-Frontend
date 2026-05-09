export const formatCurrency = (
  amount: number | string,
  currency = 'PEN',
): string => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  if (isNaN(num)) return 'S/. 0.00'

  return new Intl.NumberFormat('es-PE', {
    style:    'currency',
    currency,
    minimumFractionDigits: 2,
  }).format(num)
}

export const formatAmount = (amount: number | string): string => {
  const num = typeof amount === 'string' ? parseFloat(amount) : amount
  if (isNaN(num)) return '0.00'
  return `S/. ${num.toFixed(2)}`
}