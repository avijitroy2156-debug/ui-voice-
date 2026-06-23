'use client'

import { motion, useReducedMotion } from 'framer-motion'
import {
  AudioLines,
  Copy,
  Languages,
  ShieldCheck,
  ArrowUpRight,
} from 'lucide-react'
import { Reveal, RevealStagger, RevealItem } from '@/components/site/reveal'
import type { Route } from '@/components/site/navbar'

type Props = {
  onNavigate: (r: Route) => void
}

/**
 * Features. Bento grid with varying cell sizes — NOT three equal cards.
 * Four features (Ultra-Realistic Voices, Instant Voice Cloning, Multilingual
 * Support, Enterprise Security) laid out as:
 *   - 1 large feature cell (col-span-7, the hero feature)
 *   - 1 stat-style cell (col-span-5)
 *   - 2 medium cells side-by-side (col-span-6 each)
 */
export function Features({ onNavigate }: Props) {
  const reduce = useReducedMotion()

  return (
    <section className="border-b border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        {/* Section header */}
        <Reveal className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            What you get
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Built for modern teams
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Four capabilities, one platform. From the first demo line to a
            million concurrent calls, the same model, the same latency, the
            same voice.
          </p>
        </Reveal>

        {/* Bento grid */}
        <RevealStagger className="mt-16 grid gap-4 md:grid-cols-12">
          {/* Cell 1 — large feature: Ultra-Realistic Voices (col-span 7, row-span 2) */}
          <RevealItem className="md:col-span-7 md:row-span-2">
            <FeatureCell
              icon={<AudioLines className="h-5 w-5" />}
              index="01"
              title="Ultra-Realistic Voices"
              description="Voices modeled from 4,000-hour datasets capture breath, prosody, and micro-pauses. Listeners cannot reliably distinguish them from human recordings in blind A/B tests."
              stat="92%"
              statLabel="prefer Sonant over human reference in blind tests"
              tall
              onNavigate={onNavigate}
              reduce={reduce}
            />
          </RevealItem>

          {/* Cell 2 — stat-style: Instant Voice Cloning */}
          <RevealItem className="md:col-span-5">
            <FeatureCell
              icon={<Copy className="h-5 w-5" />}
              index="02"
              title="Instant Voice Cloning"
              description="Clone any voice from a 30-second sample. Ready to deploy in under a minute."
              stat="30s"
              statLabel="sample length required"
              onNavigate={onNavigate}
              reduce={reduce}
            />
          </RevealItem>

          {/* Cell 3 — Multilingual Support */}
          <RevealItem className="md:col-span-5">
            <FeatureCell
              icon={<Languages className="h-5 w-5" />}
              index="03"
              title="Multilingual Support"
              description="One model, 32 languages. Switch mid-sentence without re-recording."
              stat="32"
              statLabel="languages, including tonal variants"
              onNavigate={onNavigate}
              reduce={reduce}
            />
          </RevealItem>

          {/* Cell 4 — Enterprise Security (full width) */}
          <RevealItem className="md:col-span-12">
            <div className="group relative h-full overflow-hidden rounded-2xl border border-border bg-card p-8 transition-colors hover:border-foreground/30 lg:p-10">
              <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
                <div className="lg:col-span-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20">
                      <ShieldCheck className="h-5 w-5" />
                    </span>
                    <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                      04 · Enterprise security
                    </span>
                  </div>
                  <h3 className="mt-6 text-2xl font-semibold tracking-tight lg:text-3xl">
                    Enterprise Security
                  </h3>
                  <p className="mt-4 max-w-xl text-base leading-relaxed text-muted-foreground">
                    SOC 2 Type II audited. End-to-end encryption in transit and
                    at rest. No training on customer audio. Role-based access
                    controls and full audit logs ship out of the box.
                  </p>
                </div>
                <div className="lg:col-span-5">
                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'SOC 2 Type II', value: 'Audited' },
                      { label: 'Data residency', value: 'EU · US · APAC' },
                      { label: 'Encryption', value: 'AES-256' },
                      { label: 'Audit logs', value: '90 days' },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="rounded-xl border border-border bg-background p-4"
                      >
                        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                          {item.label}
                        </p>
                        <p className="mt-1.5 text-sm font-medium text-foreground">
                          {item.value}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </RevealItem>
        </RevealStagger>
      </div>
    </section>
  )
}

type CellProps = {
  icon: React.ReactNode
  index: string
  title: string
  description: string
  stat?: string
  statLabel?: string
  tall?: boolean
  onNavigate: (r: Route) => void
  reduce: boolean | null
}

function FeatureCell({
  icon,
  index,
  title,
  description,
  stat,
  statLabel,
  tall,
  onNavigate,
  reduce,
}: CellProps) {
  return (
    <motion.button
      onClick={() => onNavigate('about')}
      whileHover={reduce ? undefined : { y: -2 }}
      transition={reduce ? undefined : { type: 'spring', stiffness: 400, damping: 30 }}
      className={`group relative block h-full w-full overflow-hidden rounded-2xl border border-border bg-card p-8 text-left transition-colors hover:border-foreground/30 lg:p-10 ${
        tall ? 'min-h-[420px]' : 'min-h-[260px]'
      }`}
    >
      <div className="flex items-start justify-between">
        <span className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20">
          {icon}
        </span>
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {index}
        </span>
      </div>

      <h3
        className={`mt-8 font-semibold tracking-tight ${
          tall ? 'text-3xl lg:text-4xl' : 'text-2xl'
        }`}
      >
        {title}
      </h3>
      <p
        className={`mt-4 leading-relaxed text-muted-foreground ${
          tall ? 'text-base lg:text-lg' : 'text-sm'
        }`}
      >
        {description}
      </p>

      {stat && (
        <div className="mt-8 border-t border-border pt-6">
          <p className="font-mono text-3xl font-semibold text-foreground lg:text-4xl">
            {stat}
          </p>
          {statLabel && (
            <p className="mt-1.5 text-xs text-muted-foreground">{statLabel}</p>
          )}
        </div>
      )}

      {/* Affordance arrow — small, persistent, not an overlay */}
      <span className="absolute bottom-8 right-8 flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-all group-hover:border-foreground group-hover:text-foreground">
        <ArrowUpRight className="h-4 w-4" />
      </span>
    </motion.button>
  )
}
