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
 * Closing CTA for the About page. Different shape from the Home CTA so
 * the bookend does not repeat — quieter, two-column layout instead of a
 * centered headline. Two actions: primary "Get Started", secondary
 * "Contact Us" as plain text link.
 */
export function AboutCta({ onNavigate }: Props) {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden bg-background py-28 lg:py-40">
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-50"
        style={{
          background:
            'radial-gradient(50% 50% at 80% 30%, rgba(255,255,255,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-8">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              Join us
            </p>
            <h2 className="mt-6 text-4xl font-semibold leading-[1.1] tracking-tight sm:text-5xl lg:text-6xl">
              Join us in shaping the future of AI.
            </h2>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground">
              Build with the platform, or build the platform itself. We are
              hiring across research, engineering, and design.
            </p>
          </Reveal>

          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 16 }}
            whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.2 }}
            className="flex flex-col gap-4 lg:col-span-4 lg:items-end"
          >
            <MagneticButton
              onClick={() => onNavigate('home')}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-8 py-4 text-sm font-medium text-background"
            >
              Get Started
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </MagneticButton>
            <button
              onClick={() => onNavigate('home')}
              className="text-sm text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              or contact us
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
