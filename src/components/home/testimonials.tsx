'use client'

import { useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'

type Testimonial = {
  quote: string
  name: string
  role: string
  company: string
  initials: string
}

const TESTIMONIALS: Testimonial[] = [
  {
    quote:
      "We replaced six weeks of studio time with an afternoon of prompt iteration. The voices hold up in blind reviews against our human talent, and we ship in five languages instead of one.",
    name: "Mara Chen",
    role: "Head of Audio",
    company: "Northwind Studios",
    initials: "MC",
  },
  {
    quote:
      "Our tier-1 voice agent resolves 88% of calls without a human. The ones it escalates come with a full transcript and a recommended next step, so the human handoff is fast instead of awkward.",
    name: "Devin Okafor",
    role: "VP, Customer Experience",
    company: "Lumen Health",
    initials: "DO",
  },
  {
    quote:
      "Every NPC in our last release is voiced. Same talent across the entire 200-hour campaign, in seven languages, for less than one voice actor would have cost for English alone.",
    name: "Priya Anand",
    role: "Game Director",
    company: "Hollowmark Games",
    initials: "PA",
  },
]

/**
 * Testimonials. Horizontal slider with 3 reviews, monochrome avatars
 * (typed initials — no fake stock photos), white-bordered slides. Uses
 * state + AnimatePresence for crossfade-slide transitions.
 */
export function Testimonials() {
  const reduce = useReducedMotion()
  const [active, setActive] = useState(0)

  function go(dir: 1 | -1) {
    setActive((curr) => {
      const next = (curr + dir + TESTIMONIALS.length) % TESTIMONIALS.length
      return next
    })
  }

  const current = TESTIMONIALS[active]

  return (
    <section className="border-b border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="flex items-end justify-between gap-8">
          <Reveal className="max-w-xl">
            <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
              In their words
            </p>
            <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
              What customers say
            </h2>
          </Reveal>

          {/* Nav arrows — desktop only on the right */}
          <div className="hidden items-center gap-3 sm:flex">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground hover:bg-foreground/5"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-foreground transition-colors hover:border-foreground hover:bg-foreground/5"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Slide */}
        <div className="mt-14">
          <div className="relative min-h-[340px] overflow-hidden rounded-2xl border border-border bg-card p-8 lg:min-h-[300px] lg:p-14">
            <AnimatePresence mode="wait">
              <motion.figure
                key={active}
                initial={
                  reduce
                    ? undefined
                    : { opacity: 0, x: 24 }
                }
                animate={
                  reduce
                    ? undefined
                    : { opacity: 1, x: 0 }
                }
                exit={
                  reduce
                    ? undefined
                    : { opacity: 0, x: -24 }
                }
                transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-10 lg:grid-cols-12 lg:items-center"
              >
                {/* Big quote mark */}
                <div className="lg:col-span-2">
                  <span
                    aria-hidden
                    className="block font-mono text-7xl leading-none text-foreground/15"
                  >
                    &ldquo;
                  </span>
                </div>

                <blockquote className="lg:col-span-10">
                  <p className="text-2xl font-medium leading-snug tracking-tight text-foreground lg:text-3xl lg:leading-snug">
                    {current.quote}
                  </p>
                  <figcaption className="mt-8 flex items-center gap-4">
                    {/* Monochrome typed-initial avatar — no fake photo */}
                    <span className="flex h-12 w-12 items-center justify-center rounded-full border border-foreground/30 bg-background font-mono text-sm font-medium text-foreground">
                      {current.initials}
                    </span>
                    <div>
                      <p className="text-sm font-medium text-foreground">
                        {current.name}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {current.role}, {current.company}
                      </p>
                    </div>
                  </figcaption>
                </blockquote>
              </motion.figure>
            </AnimatePresence>
          </div>
        </div>

        {/* Dots + mobile arrows */}
        <div className="mt-8 flex items-center justify-between">
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, i) => {
              const isActive = i === active
              return (
                <button
                  key={i}
                  onClick={() => setActive(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                  aria-current={isActive}
                  className={`h-1.5 rounded-full transition-all ${
                    isActive
                      ? 'w-8 bg-foreground'
                      : 'w-1.5 bg-foreground/30 hover:bg-foreground/50'
                  }`}
                />
              )
            })}
          </div>

          {/* Mobile arrows */}
          <div className="flex items-center gap-3 sm:hidden">
            <button
              onClick={() => go(-1)}
              aria-label="Previous testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => go(1)}
              aria-label="Next testimonial"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-border text-foreground"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
