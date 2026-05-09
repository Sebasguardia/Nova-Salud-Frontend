export const fadeInUp = {
  initial:    { opacity: 0, y: 16 },
  animate:    { opacity: 1, y: 0 },
  exit:       { opacity: 0, y: -8 },
  transition: { duration: 0.3, ease: 'easeOut' as const },
}

export const scaleIn = {
  initial:    { scale: 0.92, opacity: 0 },
  animate:    { scale: 1,    opacity: 1 },
  exit:       { scale: 0.92, opacity: 0 },
  transition: { duration: 0.25 },
}

export const slideInRight = {
  initial:    { x: '100%', opacity: 0 },
  animate:    { x: 0,      opacity: 1 },
  exit:       { x: '100%', opacity: 0 },
  transition: { duration: 0.3, ease: 'easeOut' as const },
}

export const alertPulse = {
  animate:    { opacity: [0.5, 1, 0.5] },
  transition: { duration: 2, repeat: Infinity, ease: 'easeInOut' as const },
}

export const staggerChildren = {
  animate: { transition: { staggerChildren: 0.08 } },
}