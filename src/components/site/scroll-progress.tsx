'use client'

import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
} from 'framer-motion'

/**
 * Top-of-page scroll progress bar. Pure decoration; rendered null
 * when prefers-reduced-motion is set.
 */
export function ScrollProgress() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useTransform(scrollYProgress, [0, 1], [0, 1])
  const spring = useSpring(scaleX, { stiffness: 200, damping: 30, mass: 0.3 })

  if (reduce) return null

  return (
    <motion.div
      style={{ scaleX: spring, transformOrigin: 'left' }}
      className="fixed inset-x-0 top-0 z-50 h-px bg-foreground/60"
      aria-hidden
    />
  )
}
