'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'
import type { Route } from '@/components/site/navbar'

type Props = {
  onNavigate: (r: Route) => void
}

type Industry = {
  name: string
  tagline: string
  description: string
  metric: string
  metricLabel: string
  /** which side the visual sits on for this row (alternates) */
  visualSide: 'left' | 'right'
  /** A representative shape rendered as the "image" — labeled illustration, not fake UI */
  visual: 'wave' | 'grid' | 'stack' | 'orbits'
}

const INDUSTRIES: Industry[] = [
  {
    name: 'Media',
    tagline: 'Narration at production speed',
    description:
      'Newsrooms and studios render broadcast-grade voiceovers in minutes, in any language, with consistent talent across an entire series.',
    metric: '14×',
    metricLabel: 'faster than studio booking',
    visualSide: 'left',
    visual: 'wave',
  },
  {
    name: 'Gaming',
    tagline: 'Every NPC, voiced',
    description:
      ' studios ship fully-voiced worlds without voice-actor budgets. Dialog branches stay in-character across thousands of lines.',
    metric: '1.2M',
    metricLabel: 'lines voiced per release',
    visualSide: 'right',
    visual: 'grid',
  },
  {
    name: 'Education',
    tagline: 'Lessons that listen back',
    description:
      'Adaptive courseware narrates itself in the learner’s preferred language and pace, with pronunciation tuned to regional standards.',
    metric: '47',
    metricLabel: 'curriculum languages supported',
    visualSide: 'left',
    visual: 'stack',
  },
  {
    name: 'Customer Support',
    tagline: 'Agents that never tire',
    description:
      'Voice agents resolve tier-1 calls end-to-end, escalate gracefully to humans, and never drop a syllable under load.',
    metric: '88%',
    metricLabel: 'calls resolved without human transfer',
    visualSide: 'right',
    visual: 'orbits',
  },
]

/**
 * Showcase. Alternating image/text rows (zigzag) — NOT a 3-equal-cards
 * grid and NOT three identical tiles. Each row is 12 columns: visual on
 * one side (5 cols), text on the other (7 cols). The visual is an honest
 * labeled illustration (an abstract SVG composition), never fake product
 * UI built from grey divs.
 */
export function Showcase({ onNavigate }: Props) {
  const reduce = useReducedMotion()

  return (
    <section className="border-b border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            In production
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            Trusted across industries
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            From newsrooms to contact centers, teams ship voice experiences
            that would have required a studio, a cast, and six weeks.
          </p>
        </Reveal>

        <div className="mt-20 space-y-24 lg:space-y-32">
          {INDUSTRIES.map((industry, i) => (
            <ShowcaseRow
              key={industry.name}
              industry={industry}
              index={i}
              reduce={reduce}
              onNavigate={onNavigate}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

function ShowcaseRow({
  industry,
  index,
  reduce,
  onNavigate,
}: {
  industry: Industry
  index: number
  reduce: boolean | null
  onNavigate: (r: Route) => void
}) {
  const visualFirst = industry.visualSide === 'left'

  return (
    <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
      {/* Visual */}
      <motion.div
        initial={reduce ? undefined : { opacity: 0, x: visualFirst ? -24 : 24 }}
        whileInView={reduce ? undefined : { opacity: 1, x: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className={`lg:col-span-5 ${
          visualFirst ? 'lg:order-1' : 'lg:order-2'
        }`}
      >
        <IndustryVisual
          kind={industry.visual}
          name={industry.name}
          index={index}
        />
      </motion.div>

      {/* Text */}
      <motion.div
        initial={reduce ? undefined : { opacity: 0, y: 16 }}
        whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-80px' }}
        transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1], delay: 0.1 }}
        className={`lg:col-span-7 ${
          visualFirst ? 'lg:order-2' : 'lg:order-1'
        }`}
      >
        <div className="flex items-baseline gap-4">
          <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
            {String(index + 1).padStart(2, '0')}
          </span>
          <span className="h-px flex-1 bg-border" />
        </div>

        <h3 className="mt-6 text-4xl font-semibold tracking-tight lg:text-5xl">
          {industry.name}
        </h3>
        <p className="mt-3 text-xl font-medium text-foreground/90 lg:text-2xl">
          {industry.tagline}
        </p>
        <p className="mt-5 max-w-xl text-base leading-relaxed text-muted-foreground">
          {industry.description}
        </p>

        <div className="mt-8 flex items-end gap-6">
          <div>
            <p className="font-mono text-4xl font-semibold text-foreground lg:text-5xl">
              {industry.metric}
            </p>
            <p className="mt-1.5 max-w-[16rem] text-xs leading-relaxed text-muted-foreground">
              {industry.metricLabel}
            </p>
          </div>
        </div>

        <button
          onClick={() => onNavigate('about')}
          className="group mt-8 inline-flex items-center gap-2 text-sm font-medium text-foreground"
        >
          Read the case study
          <span className="flex h-7 w-7 items-center justify-center rounded-full border border-border transition-all group-hover:border-foreground">
            <ArrowUpRight className="h-3.5 w-3.5" />
          </span>
        </button>
      </motion.div>
    </div>
  )
}

/**
 * Honest labeled illustration. A different abstract SVG composition per
 * industry — NOT grey-div fake product UI. Each one is a real geometric
 * statement that maps to the industry metaphor.
 */
function IndustryVisual({
  kind,
  name,
  index,
}: {
  kind: Industry['visual']
  name: string
  index: number
}) {
  return (
    <div className="relative aspect-square w-full overflow-hidden rounded-2xl border border-border bg-card">
      {/* Caption — labels the illustration, so it cannot be mistaken for a product screenshot */}
      <div className="absolute left-5 top-5 z-10 flex items-center gap-2">
        <span className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          {name} · illustration
        </span>
      </div>

      <div className="absolute inset-0 flex items-center justify-center p-12">
        {kind === 'wave' && <WaveVisual />}
        {kind === 'grid' && <GridVisual />}
        {kind === 'stack' && <StackVisual />}
        {kind === 'orbits' && <OrbitsVisual />}
      </div>

      {/* Index marker, bottom-right */}
      <span className="absolute bottom-5 right-5 font-mono text-xs uppercase tracking-widest text-muted-foreground">
        fig. {String(index + 1).padStart(2, '0')}
      </span>
    </div>
  )
}

/* ---------- Visual compositions (pure SVG, monochrome) ---------- */

function WaveVisual() {
  // Stacked horizontal "track" lines — media / broadcast metaphor.
  return (
    <svg
      viewBox="0 0 200 200"
      className="h-full w-full"
      fill="none"
      stroke="currentColor"
      aria-hidden
    >
      {[40, 70, 100, 130, 160].map((y, i) => (
        <g key={y} className="text-foreground" opacity={0.3 + i * 0.15}>
          <path
            d={`M10 ${y} Q 40 ${y - 18 - i * 2}, 70 ${y} T 130 ${y} T 190 ${y}`}
            strokeWidth="1.2"
          />
        </g>
      ))}
    </svg>
  )
}

function GridVisual() {
  // 8×8 dot grid that fades in — gaming / world-tile metaphor.
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      {Array.from({ length: 8 }).map((_, row) =>
        Array.from({ length: 8 }).map((_, col) => {
          const distance = Math.abs(row - 3.5) + Math.abs(col - 3.5)
          const opacity = Math.max(0.1, 1 - distance / 8)
          return (
            <circle
              key={`${row}-${col}`}
              cx={20 + col * 22}
              cy={20 + row * 22}
              r={3}
              className="fill-foreground"
              opacity={opacity}
            />
          )
        }),
      )}
    </svg>
  )
}

function StackVisual() {
  // Stacked horizontal bars of varying widths — curriculum / layered content.
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      {[
        { y: 50, w: 160, o: 0.9 },
        { y: 78, w: 130, o: 0.75 },
        { y: 106, w: 145, o: 0.6 },
        { y: 134, w: 110, o: 0.45 },
        { y: 162, w: 90, o: 0.3 },
      ].map((b, i) => (
        <rect
          key={i}
          x={20}
          y={b.y}
          width={b.w}
          height={6}
          rx={3}
          className="fill-foreground"
          opacity={b.o}
        />
      ))}
    </svg>
  )
}

function OrbitsVisual() {
  // Concentric orbits with nodes — support / agent network metaphor.
  return (
    <svg viewBox="0 0 200 200" className="h-full w-full" aria-hidden>
      {[40, 60, 80].map((r, i) => (
        <circle
          key={r}
          cx={100}
          cy={100}
          r={r}
          className="stroke-foreground"
          strokeWidth={1}
          fill="none"
          opacity={0.3 + i * 0.15}
        />
      ))}
      {/* center node */}
      <circle cx={100} cy={100} r={6} className="fill-foreground" />
      {/* orbital nodes */}
      <circle cx={140} cy={100} r={4} className="fill-foreground" opacity={0.9} />
      <circle cx={100} cy={60} r={4} className="fill-foreground" opacity={0.7} />
      <circle cx={60} cy={100} r={4} className="fill-foreground" opacity={0.5} />
      <circle cx={100} cy={140} r={4} className="fill-foreground" opacity={0.8} />
    </svg>
  )
}
