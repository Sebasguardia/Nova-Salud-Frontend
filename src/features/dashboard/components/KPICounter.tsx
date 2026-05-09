import { useEffect, useRef } from 'react'
import { gsap } from '@/libs/gsap'
import { cn } from '@/utils/cn'

interface KPICounterProps {
  value:      number
  prefix?:    string
  suffix?:    string
  decimals?:  number
  className?: string
}

const KPICounter = ({ value, prefix = '', suffix = '', decimals = 0, className }: KPICounterProps) => {
  const ref = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (!ref.current) return
    const obj = { val: 0 }
    gsap.to(obj, {
      val:      value,
      duration: 1.2,
      ease:     'power2.out',
      onUpdate: () => {
        if (ref.current) {
          ref.current.textContent = `${prefix}${obj.val.toFixed(decimals)}${suffix}`
        }
      },
    })
  }, [value, prefix, suffix, decimals])

  return (
    <span ref={ref} className={cn('tabular-nums', className)}>
      {prefix}0{suffix}
    </span>
  )
}

export default KPICounter