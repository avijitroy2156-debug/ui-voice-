'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Sparkles, BadgeCheck, Accessibility, ShieldCheck } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'

type Value = {
  icon: React.ReactNode
  title: string
  description: string
}

const VALUES: Value[] = [
  {
    icon: <Sparkles className="h-5 w-5" />,
    title: 'Innovation',
    description:
      'We ship the model that should not be possible yet, then we ship the next one. Every release raises the bar on what realistic voice can do.',
  },
  {
    icon: <BadgeCheck className="h-5 w-5" />,
    title: 'Quality',
    description:
      'A voice that glitches once loses the listener forever. We measure quality in blind A/B tests against human reference, not in benchmark scores.',
  },
  {
    icon: <Accessibility className="h-5 w-5" />,
    title: 'Accessibility',
    description:
      'Voice is the most accessible interface we have. Every feature we ship has to work for the listener who cannot see the screen, in the language they think in.',
  },
  {
    icon: <ShieldCheck className="h-5 w-5" />,
    title: 'Trust',
    description:
      'We never train on customer audio. Consent, watermarking, and audit logs are defaults, not options. The same model that serves a newsroom serves a hospital.',
  },
]

/**
 * Mission & values. 2×2 card grid with white (foreground) borders.
 * Asymmetric reveal stagger across the four cards.
 */
export function Values() {
  const reduce = useReducedMotion()

  return (
    <section className="border-b border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            What we stand for
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Mission & values
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Make voice technology so natural, expressive, and trustworthy that
            it disappears into the conversation.
          </p>
        </Reveal>

        <div className="mt-16 grid gap-4 sm:grid-cols-2">
          {VALUES.map((value, i) => (
            <motion.div
              key={value.title}
              initial={reduce ? undefined : { opacity: 0, y: 16 }}
              whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{
                duration: 0.5,
                ease: [0.22, 1, 0.36, 1],
                delay: i * 0.08,
              }}
              className="group relative overflow-hidden rounded-2xl border border-foreground/20 bg-card p-8 transition-colors hover:border-foreground/50 lg:p-10"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-foreground/20 text-foreground">
                  {value.icon}
                </span>
                <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
                  0{i + 1}
                </span>
              </div>
              <h3 className="mt-8 text-2xl font-semibold tracking-tight">
                {value.title}
              </h3>
              <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                {value.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
