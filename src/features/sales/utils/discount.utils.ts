export const formatDiscountLabel = (type: string, value: number): string => {
  switch (type) {
    case 'PERCENTAGE':        return `${value}% de descuento`
    case 'FIXED_AMOUNT':      return `S/. ${value} de descuento`
    case 'BY_MINIMUM_AMOUNT': return `${value}% por monto mínimo`
    case 'BY_QUANTITY':       return `${value}% por cantidad`
    case 'BY_CATEGORY':       return `${value}% por categoría`
    case 'BY_PRODUCT':        return `${value}% en producto`
    case 'BY_LOYALTY_POINTS': return `Descuento por puntos`
    default:                  return 'Descuento aplicado'
  }
}