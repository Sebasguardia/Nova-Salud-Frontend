export const getPointsProgress = (
  balance: number,
  accumulated: number,
): number => {
  if (accumulated === 0) return 0
  return Math.round((balance / Math.max(accumulated, 100)) * 100)
}

export const formatPoints = (points: number): string =>
  `${points.toLocaleString('es-PE')} pts`

export const calcPointsValue = (points: number, rate = 0.01): string =>
  `S/. ${(points * rate).toFixed(2)}`