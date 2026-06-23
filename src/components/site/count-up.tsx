'use client'

import { useEffect, useRef, useState } from 'react'
import {
  useInView,
  useMotionValue,
  useSpring,
  useMotionValueEvent,
  useReducedMotion,
} from 'framer-motion'

type Props = {
  to: number
  /** formatting helper, e.g. (n) => n.toLocaleString() */
  format?: (n: number) => string
  className?: string
}

/**
 * Animated number that counts up on enter. Uses a motion value + spring
 * for the interpolation, and a single useState purely to bridge the
 * animated value into a renderable integer.
 */
export function CountUp({ to, format, className }: Props) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-50px' })
  const mv = useMotionValue(0)
  const spring = useSpring(mv, { stiffness: 90, damping: 20 })
  const [display, setDisplay] = useState(0)

  useMotionValueEvent(spring, 'change', (v) => {
    setDisplay(Math.round(v))
  })

  useEffect(() => {
    if (inView) mv.set(to)
  }, [inView, to, mv])

  const value = reduce ? to : display
  const formatted = format ? format(value) : value.toLocaleString()

  return <span ref={ref} className={className}>{formatted}</span>
}
