import { useEffect, useRef } from 'react'
import { gsap } from '@/libs/gsap'
import {
  BENTO_STAGGER_DELAY,
  BENTO_DURATION,
  BENTO_EASE,
  BENTO_FROM_SCALE,
  BENTO_FROM_Y,
} from '../constants/bento.layout'

export const useBentoAnimation = () => {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!containerRef.current) return

    const cells = containerRef.current.querySelectorAll('.bento-cell')
    if (cells.length === 0) return

    gsap.fromTo(
      cells,
      { scale: BENTO_FROM_SCALE, y: BENTO_FROM_Y, opacity: 0 },
      {
        scale:    1,
        y:        0,
        opacity:  1,
        duration: BENTO_DURATION,
        stagger:  BENTO_STAGGER_DELAY,
        ease:     BENTO_EASE,
        clearProps: 'scale,y',
      },
    )
  }, [])

  return containerRef
}