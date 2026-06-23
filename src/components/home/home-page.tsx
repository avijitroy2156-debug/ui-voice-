'use client'

import { Hero } from './hero'
import { Features } from './features'
import { Showcase } from './showcase'
import { Testimonials } from './testimonials'
import { CtaBanner } from './cta-banner'
import type { Route } from '@/components/site/navbar'

type Props = {
  onNavigate: (r: Route) => void
}

export function HomePage({ onNavigate }: Props) {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <Features onNavigate={onNavigate} />
      <Showcase onNavigate={onNavigate} />
      <Testimonials />
      <CtaBanner onNavigate={onNavigate} />
    </>
  )
}
