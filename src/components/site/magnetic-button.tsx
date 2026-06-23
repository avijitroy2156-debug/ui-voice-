'use client'

import { useRef, type ReactNode } from 'react'
import {
  motion,
  useMotionValue,
  useSpring,
  useReducedMotion,
} from 'framer-motion'

const SPRING = { stiffness: 400, damping: 30 } // snappy preset

type Props = {
  children: ReactNode
  strength?: number
  className?: string
  onClick?: () => void
  'aria-label'?: string
}

/**
 * Magnetic hover for primary CTAs. Tracks pointer in motion values
 * (bypassing React state) so 60Hz mousemove does not trigger re-renders.
 * Reduced motion users get a static button.
 */
export function MagneticButton({
  children,
  strength = 0.35,
  className,
  onClick,
  ...rest
}: Props) {
  const reduce = useReducedMotion()
  const ref = useRef<HTMLButtonElement>(null)
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const sx = useSpring(x, SPRING)
  const sy = useSpring(y, SPRING)

  function handleMove(e: React.MouseEvent<HTMLButtonElement>) {
    if (reduce || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const relX = e.clientX - (rect.left + rect.width / 2)
    const relY = e.clientY - (rect.top + rect.height / 2)
    x.set(relX * strength)
    y.set(relY * strength)
  }

  function handleLeave() {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.button
      ref={ref}
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      onClick={onClick}
      style={reduce ? undefined : { x: sx, y: sy }}
      className={className}
      aria-label={rest['aria-label']}
    >
      {children}
    </motion.button>
  )
}
