'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { CountUp } from '@/components/site/count-up'
import { Reveal } from '@/components/site/reveal'

type Metric = {
  prefix?: string
  value: number
  suffix?: string
  label: string
  caption: string
  /** For non-integer values like 99.9%, render the literal string instead. */
  literal?: string
}

const METRICS: Metric[] = [
  {
    value: 10,
    suffix: 'M+',
    label: 'Users',
    caption: 'Active creators building with Sonant every month.',
  },
  {
    value: 100,
    suffix: '+',
    label: 'Countries',
    caption: 'Where Sonant voices ship in production today.',
  },
  {
    literal: '500M+',
    value: 500,
    suffix: 'M+',
    label: 'Audio generations',
    caption: 'Voice renders served in the last 12 months.',
  },
  {
    literal: '99.9%',
    value: 99,
    suffix: '%',
    label: 'Uptime',
    caption: 'Production SLA, measured monthly across all regions.',
  },
]

/**
 * Numbers section. Large animated counters — but capped at one row, and
 * each counter is paired with a real caption (not a fireworks display).
 * Reduced-motion users see the final value instantly.
 */
export function Numbers() {
  const reduce = useReducedMotion()

  return (
    <section className="border-b border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            By the numbers
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Measured in production
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Not projections. Not beta numbers. Every figure below is from the
            last 12 months of live traffic.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
          {METRICS.map((metric, i) => (
            <motion.div
              key={metric.label}
              initial={reduce ? undefined : { opacity: 0 }}
              whileInView={reduce ? undefined : { opacity: 1 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.1,
              }}
              className="bg-background p-8 lg:p-10"
            >
              <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                {metric.label}
              </p>
              <p className="mt-4 font-semibold leading-none tracking-tight text-foreground">
                <span className="text-5xl lg:text-6xl">
                  {metric.literal ? (
                    metric.literal
                  ) : (
                    <>
                      {metric.prefix}
                      <CountUp to={metric.value} />
                      {metric.suffix}
                    </>
                  )}
                </span>
              </p>
              <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
                {metric.caption}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
