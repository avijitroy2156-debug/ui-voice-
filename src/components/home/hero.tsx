'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { WordReveal } from '@/components/site/reveal'
import { Waveform } from '@/components/site/waveform'
import { MagneticButton } from '@/components/site/magnetic-button'
import type { Route } from '@/components/site/navbar'

type Props = {
  onNavigate: (r: Route) => void
}

/**
 * Hero. Asymmetric 7/5 split — headline + CTAs left, audio waveform
 * visualization right. NOT a centered hero over a gradient. One primary
 * CTA (Start Free), one secondary (Book Demo).
 */
export function Hero({ onNavigate }: Props) {
  const reduce = useReducedMotion()

  return (
    <section className="relative overflow-hidden border-b border-border bg-background pt-32 pb-24 lg:pt-40 lg:pb-32">
      {/* Background — a single soft radial highlight off-center. No mesh. */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          background:
            'radial-gradient(60% 50% at 70% 30%, rgba(255,255,255,0.06) 0%, transparent 70%)',
        }}
      />

      <div className="relative mx-auto grid max-w-7xl items-center gap-16 px-6 lg:grid-cols-12 lg:gap-12 lg:px-8">
        {/* Left: 7/12 on desktop */}
        <div className="lg:col-span-7">
          {/* Eyebrow — semantic, not numbered. One per page (this is the one). */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground"
          >
            <span className="h-px w-8 bg-muted-foreground/60" />
            Voice intelligence platform
          </motion.div>

          <WordReveal
            text="AI That Speaks Like Humans."
            className="mt-6 text-5xl font-semibold leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          />

          <motion.p
            initial={reduce ? undefined : { opacity: 0, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.4,
            }}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted-foreground"
          >
            Create, scale, and deploy realistic AI experiences with powerful
            voice technology.
          </motion.p>

          <motion.div
            initial={reduce ? undefined : { opacity: 0, y: 12 }}
            animate={reduce ? undefined : { opacity: 1, y: 0 }}
            transition={{
              duration: 0.6,
              ease: [0.22, 1, 0.36, 1],
              delay: 0.55,
            }}
            className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center"
          >
            <MagneticButton
              onClick={() => onNavigate('about')}
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background"
            >
              Start Free
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
            </MagneticButton>
            <button
              onClick={() => onNavigate('about')}
              className="inline-flex items-center justify-center gap-2 rounded-full border border-foreground/30 px-6 py-3.5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-foreground/5"
            >
              Book Demo
              <ArrowUpRight className="h-4 w-4" />
            </button>
          </motion.div>

          {/* Trust line — real number, no greyed-out logos */}
          <motion.div
            initial={reduce ? undefined : { opacity: 0 }}
            animate={reduce ? undefined : { opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="mt-12 flex items-center gap-4 text-sm text-muted-foreground"
          >
            <span className="font-mono text-foreground">10M+</span>
            <span>creators building with Sonant</span>
            <span className="hidden h-4 w-px bg-border sm:block" />
            <span className="hidden sm:inline">
              <span className="font-mono text-foreground">99.9%</span> uptime SLA
            </span>
          </motion.div>
        </div>

        {/* Right: 5/12 — waveform visual */}
        <motion.div
          initial={reduce ? undefined : { opacity: 0, scale: 0.96 }}
          animate={reduce ? undefined : { opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
          className="lg:col-span-5"
        >
          <div className="relative aspect-[4/5] w-full overflow-hidden rounded-2xl border border-border bg-card">
            {/* Header strip — looks like an audio track card, not a fake product UI */}
            <div className="flex items-center justify-between border-b border-border px-5 py-4">
              <div className="flex items-center gap-2">
                <span className="h-2 w-2 rounded-full bg-foreground/40" />
                <span className="h-2 w-2 rounded-full bg-foreground/40" />
                <span className="h-2 w-2 rounded-full bg-foreground" />
              </div>
              <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                live · 00:42
              </span>
            </div>

            {/* Waveform body */}
            <div className="flex h-[calc(100%-72px)] flex-col justify-center px-6 py-8">
              <div className="flex items-baseline justify-between">
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  Voice output
                </span>
                <span className="font-mono text-xs text-muted-foreground">
                  48 kHz · stereo
                </span>
              </div>
              <Waveform
                bars={48}
                className="mt-8 h-32"
                active
              />
              <div className="mt-8 flex items-center justify-between border-t border-border pt-5">
                <div>
                  <p className="text-sm font-medium text-foreground">
                    English · Sarah
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Realistic · Conversational
                  </p>
                </div>
                <button
                  className="flex h-11 w-11 items-center justify-center rounded-full bg-foreground text-background transition-transform hover:scale-105 active:scale-95"
                  aria-label="Play sample"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="ml-0.5 h-4 w-4 fill-current"
                    aria-hidden
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>

          {/* Small caption under the visual — replaces fake product UI */}
          <p className="mt-4 text-center text-xs text-muted-foreground">
            Voice rendered live from a text prompt. No pre-recorded audio.
          </p>
        </motion.div>
      </div>
    </section>
  )
}
