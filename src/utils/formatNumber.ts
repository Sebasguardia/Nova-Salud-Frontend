export const formatNumber = (n: number): string =>
  new Intl.NumberFormat('es-PE').format(n)

export const formatPercent = (n: number, decimals = 1): string =>
  `${n.toFixed(decimals)}%`