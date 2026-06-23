'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { MagneticButton } from '@/components/site/magnetic-button'
import { Reveal } from '@/components/site/reveal'
import type { Route } from '@/components/site/navbar'

type Props = {
  onNavigate: (r: Route) => void
}

/**
 * Closing CTA. NOT a full-width gradient banner. Solid black surface with
 * a subtle radial glow (the only place a glow appears on the page, so it
 * reads as motivated, not decorative). One primary CTA, one secondary
 * action as plain text link below.
 */
export function CtaBanner({ onNavigate }: Props) {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden border-b border-border bg-background py-28 lg:py-40">
      {/* Subtle radial glow — the one sanctioned glow on the page */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(50% 60% at 50% 50%, rgba(255,255,255,0.08) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-3xl px-6 text-center lg:px-8">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            Get started
          </p>
          <motion.h2
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
            className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl"
          >
            Ready to transform your audio experience?
          </motion.h2>
          <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
            Start with 10,000 free generations. No credit card, no sales call,
            no watermark.
          </p>
        </Reveal>

        <motion.div
          initial={reduce ? undefined : { opacity: 0, y: 16 }}
          whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.25 }}
          className="mt-12 flex flex-col items-center gap-4"
        >
          <MagneticButton
            onClick={() => onNavigate('about')}
            className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-medium text-background"
          >
            Start Free
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </MagneticButton>
          <button
            onClick={() => onNavigate('about')}
            className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
          >
            or contact sales
          </button>
        </motion.div>
      </div>
    </section>
  )
}
