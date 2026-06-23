'use client'

import { type ReactNode } from 'react'
import {
  motion,
  useReducedMotion,
  type Variants,
} from 'framer-motion'

const containerVariants: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.05 },
  },
}

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 16 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
  },
}

/** Wraps a group of children so they fade/slide in together when scrolled into view. */
export function RevealStagger({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: '-100px' }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** A single item inside a RevealStagger. Inherits the stagger from its parent. */
export function RevealItem({
  children,
  className,
}: {
  children: ReactNode
  className?: string
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div variants={itemVariants} className={className}>
      {children}
    </motion.div>
  )
}

/** Single-element reveal without stagger orchestration. */
export function Reveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode
  className?: string
  delay?: number
}) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/**
 * Word-by-word headline reveal. Splits on whitespace, preserves wrapping.
 * Cap usage to one short headline per page.
 */
export function WordReveal({
  text,
  className,
}: {
  text: string
  className?: string
}) {
  const reduce = useReducedMotion()

  if (reduce) {
    return <h1 className={className}>{text}</h1>
  }

  const tokens = text.split(/(\s+)/)

  return (
    <motion.h1
      variants={{
        hidden: {},
        visible: { transition: { staggerChildren: 0.06 } },
      }}
      initial="hidden"
      animate="visible"
      className={className}
    >
      {tokens.map((token, i) =>
        /^\s+$/.test(token) ? (
          token
        ) : (
          <motion.span
            key={i}
            variants={{
              hidden: { opacity: 0, y: '0.4em' },
              visible: {
                opacity: 1,
                y: 0,
                transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
              },
            }}
            className="inline-block"
          >
            {token}
          </motion.span>
        ),
      )}
    </motion.h1>
  )
}
