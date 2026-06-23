'use client'

import { useState, useEffect } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Navbar, type Route } from '@/components/site/navbar'
import { Footer } from '@/components/site/footer'
import { ScrollProgress } from '@/components/site/scroll-progress'
import { HomePage } from '@/components/home/home-page'
import { AboutPage } from '@/components/about/about-page'

export default function Home() {
  const reduce = useReducedMotion()
  const [route, setRoute] = useState<Route>('home')

  function handleNavigate(r: Route) {
    setRoute(r)
    // Scroll to top on route change.
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    }
  }

  // Keep document.title in sync with the active route.
  useEffect(() => {
    if (typeof document === 'undefined') return
    document.title =
      route === 'home'
        ? 'Sonant — AI That Speaks Like Humans'
        : 'About — Sonant'
  }, [route])

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <ScrollProgress />
      <Navbar route={route} onNavigate={handleNavigate} />

      <main className="flex-1">
        <AnimatePresence mode="wait">
          <motion.div
            key={route}
            initial={reduce ? undefined : { opacity: 0 }}
            animate={reduce ? undefined : { opacity: 1 }}
            exit={reduce ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            {route === 'home' ? (
              <HomePage onNavigate={handleNavigate} />
            ) : (
              <AboutPage onNavigate={handleNavigate} />
            )}
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer onNavigate={handleNavigate} />
    </div>
  )
}
