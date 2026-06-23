'use client'

import { AboutHero } from './about-hero'
import { Timeline } from './timeline'
import { Values } from './values'
import { Team } from './team'
import { Numbers } from './numbers'
import { AboutCta } from './about-cta'
import type { Route } from '@/components/site/navbar'

type Props = {
  onNavigate: (r: Route) => void
}

export function AboutPage({ onNavigate }: Props) {
  return (
    <>
      <AboutHero onNavigate={onNavigate} />
      <Timeline />
      <Values />
      <Team />
      <Numbers />
      <AboutCta onNavigate={onNavigate} />
    </>
  )
}
