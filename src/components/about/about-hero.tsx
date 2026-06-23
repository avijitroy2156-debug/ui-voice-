'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { WordReveal } from '@/components/site/reveal'
import { MagneticButton } from '@/components/site/magnetic-button'
import type { Route } from '@/components/site/navbar'

type Props = {
  onNavigate: (r: Route) => void
}

/**
 * About hero. Large typography, minimal layout, black background.
 * Left-aligned (not centered). One eyebrow, one headline, one subtitle,
 * one CTA. No gradient.
 */
export function AboutHero({ onNavigate }: Props) {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden border-b border-border bg-background pt-32 pb-24 lg:pt-44 lg:pb-32">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(40% 50% at 20% 30%, rgba(255,255,255,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 12 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground"
        >
          <span className="h-px w-8 bg-muted-foreground/60" />
          About Sonant
        </motion.div>

        <WordReveal
          text="Building the future of human-AI communication."
          className="mt-6 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
        />

        <motion.p
          initial={reduce ? undefined : { opacity: 0, y: 12 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.4 }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-muted-foreground"
        >
          We believe technology should sound natural, expressive, and
          accessible.
        </motion.p>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 12 }}
          animate={reduce ? undefined : { opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.55 }}
          className="mt-10"
        >
          <MagneticButton
            onClick={() => onNavigate('home')}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background"
          >
            Get Started
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </MagneticButton>
        </motion.div>
      </div>
    </section>
  )
}
