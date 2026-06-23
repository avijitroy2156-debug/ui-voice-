'use client'

import { motion, useReducedMotion } from 'framer-motion'
import { Linkedin } from 'lucide-react'
import { Reveal } from '@/components/site/reveal'

type Member = {
  name: string
  role: string
  bio: string
  initials: string
  category: 'Founder' | 'Leadership' | 'Advisors'
}

const TEAM: Member[] = [
  {
    name: 'Mira Halvorsen',
    role: 'Founder & CEO',
    bio: 'Former principal audio engineer at Northwind. Built the first Sonant model on a single GPU in a Berlin basement.',
    initials: 'MH',
    category: 'Founder',
  },
  {
    name: 'Tomás Reyes',
    role: 'Chief Technology Officer',
    bio: 'Led speech ML at two prior startups. Owns the model architecture and the latency budget that lets voices respond in under 200ms.',
    initials: 'TR',
    category: 'Leadership',
  },
  {
    name: 'Anya Kowalski',
    role: 'VP, Product',
    bio: 'Shipped the voice cloning studio, the multilingual model, and the agent runtime. Started as Sonant’s first designer.',
    initials: 'AK',
    category: 'Leadership',
  },
  {
    name: 'Devin Park',
    role: 'VP, Engineering',
    bio: 'Scales the inference stack to a million concurrent calls. Previously built real-time pipelines at a trading firm.',
    initials: 'DP',
    category: 'Leadership',
  },
  {
    name: 'Dr. Helene Achebe',
    role: 'Advisor · Linguistics',
    bio: 'Professor of phonetics at Humboldt. Reviews every new language release for prosody and pronunciation fidelity.',
    initials: 'HA',
    category: 'Advisors',
  },
  {
    name: 'Kenji Watanabe',
    role: 'Advisor · Security',
    bio: 'Former CISO at a national broadcaster. Designed the watermarking and audit trail that ships with every voice.',
    initials: 'KW',
    category: 'Advisors',
  },
]

const CATEGORIES: Member['category'][] = ['Founder', 'Leadership', 'Advisors']

/**
 * Team section. Circular profile images — typed monochrome initials in
 * bordered circles (no fake stock photos). Grouped by category. Hover
 * reveals the bio + a (placeholder) LinkedIn icon.
 */
export function Team() {
  const reduce = useReducedMotion()

  return (
    <section className="border-b border-border bg-background py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="max-w-2xl">
          <p className="text-xs uppercase tracking-[0.18em] text-muted-foreground">
            The people
          </p>
          <h2 className="mt-4 text-4xl font-semibold tracking-tight sm:text-5xl">
            The team behind the voice
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Audio engineers, ML researchers, product designers, and one
            phonetician. We argue about breath pauses for fun.
          </p>
        </Reveal>

        <div className="mt-16 space-y-16">
          {CATEGORIES.map((category) => {
            const members = TEAM.filter((m) => m.category === category)
            return (
              <div key={category}>
                <div className="flex items-center gap-4">
                  <h3 className="text-sm font-medium uppercase tracking-widest text-muted-foreground">
                    {category}
                  </h3>
                  <span className="h-px flex-1 bg-border" />
                </div>
                <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {members.map((member, i) => (
                    <motion.article
                      key={member.name}
                      initial={reduce ? undefined : { opacity: 0, y: 16 }}
                      whileInView={reduce ? undefined : { opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: '-80px' }}
                      transition={{
                        duration: 0.5,
                        ease: [0.22, 1, 0.36, 1],
                        delay: i * 0.08,
                      }}
                      className="group relative overflow-hidden rounded-2xl border border-border bg-card p-6 transition-colors hover:border-foreground/30"
                    >
                      <div className="flex items-start gap-4">
                        {/* Circular typed-initial avatar */}
                        <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full border border-foreground/30 bg-background font-mono text-base font-medium text-foreground">
                          {member.initials}
                        </span>
                        <div className="flex-1">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <p className="text-base font-medium text-foreground">
                                {member.name}
                              </p>
                              <p className="mt-0.5 text-sm text-muted-foreground">
                                {member.role}
                              </p>
                            </div>
                            <a
                              href="#"
                              aria-label={`${member.name} on LinkedIn`}
                              className="flex h-8 w-8 items-center justify-center rounded-full border border-border text-muted-foreground opacity-0 transition-all group-hover:border-foreground group-hover:text-foreground group-hover:opacity-100"
                            >
                              <Linkedin className="h-3.5 w-3.5" />
                            </a>
                          </div>
                        </div>
                      </div>
                      <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
                        {member.bio}
                      </p>
                    </motion.article>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
