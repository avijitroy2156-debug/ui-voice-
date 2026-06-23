'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Reveal } from '@/components/site/reveal'

type Milestone = {
  year: string
  title: string
  description: string
}

const MILESTONES: Milestone[] = [
  {
    year: '2021',
    title: 'Founded in Berlin',
    description:
      'Three ex-audio engineers and one ML researcher started Sonant in a converted recording studio. The first model trained on 80 hours of public-domain audiobook data.',
  },
  {
    year: '2022',
    title: 'First production voice',
    description:
      'Shipped our first commercial voice for a German newsroom. The same anchor used it for late-night bulletins when no human talent was available. Listeners did not notice.',
  },
  {
    year: '2023',
    title: 'Voice cloning, in 30 seconds',
    description:
      'Released instant cloning. A 30-second sample became a deployable voice in under a minute. Adoption crossed 1M creators within nine months.',
  },
  {
    year: '2024',
    title: 'Multilingual, one model',
    description:
      'The unified model shipped, supporting 32 languages from a single checkpoint. Studios stopped recording separate talent per locale.',
  },
  {
    year: '2025',
    title: '10M creators, 100+ countries',
    description:
      'Crossed 10M active creators across 100+ countries. Voice agents now handle tier-1 support for some of the largest contact centers in production.',
  },
]

/**
 * Our story. Vertical timeline with a single hairline rail on the left,
 * nodes at each milestone. Each milestone reveals on enter. No em-dashes,
 * no version labels.
 */
export function Timeline() {
  const reduce = useReducedMotion()

  return (
    <section className="border-b border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="grid gap-16 lg:grid-cols-12 lg:gap-12">
          {/* Left column — section title */}
          <div className="lg:col-span-4">
            <Reveal>
              <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
                Our story
              </p>
              <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
                From a Berlin studio to 100+ countries
              </h2>
              <p className="mt-5 text-base leading-relaxed text-muted-foreground">
                We started with one question: can a machine speak so naturally
                that a listener trusts it the way they trust a friend? Five
                years later, the answer is yes, and the timeline below is how
                we got here.
              </p>
            </Reveal>
          </div>

          {/* Right column — timeline */}
          <div className="lg:col-span-8">
            <ol className="relative border-l border-border pl-8">
              {MILESTONES.map((m, i) => (
                <motion.li
                  key={m.year}
                  initial={reduce ? undefined : { opacity: 0, x: 16 }}
                  whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: '-80px' }}
                  transition={{
                    duration: 0.6,
                    ease: [0.22, 1, 0.36, 1],
                    delay: i * 0.05,
                  }}
                  className="relative pb-14 last:pb-0"
                >
                  {/* Node on the rail */}
                  <span
                    aria-hidden
                    className="absolute -left-[33px] top-1.5 flex h-3 w-3 items-center justify-center rounded-full border border-foreground bg-background"
                  >
                    <span className="block h-1 w-1 rounded-full bg-foreground" />
                  </span>

                  <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:gap-6">
                    <span className="font-mono text-sm uppercase tracking-widest text-foreground">
                      {m.year}
                    </span>
                    <h3 className="text-xl font-semibold tracking-tight text-foreground">
                      {m.title}
                    </h3>
                  </div>
                  <p className="mt-3 max-w-2xl text-base leading-relaxed text-muted-foreground">
                    {m.description}
                  </p>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  )
}
