'use client'

import { useEffect, useState } from 'react'
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { cn } from '@/lib/utils'

export type Route = 'home' | 'about'

type Props = {
  route: Route
  onNavigate: (r: Route) => void
}

const NAV_ITEMS: { label: string; route: Route }[] = [
  { label: 'Home', route: 'home' },
  { label: 'About', route: 'about' },
]

/**
 * Top navigation. Solid dark surface, hairline bottom border, transforms
 * on scroll (transparent at top, solid after 24px). Mobile uses a Sheet
 * pattern from shadcn/ui — kept inline for layout simplicity.
 *
 * Locked dark — no theme toggle, per the monochrome brand identity.
 */
export function Navbar({ route, onNavigate }: Props) {
  const reduce = useReducedMotion()
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  function go(r: Route) {
    onNavigate(r)
    setMobileOpen(false)
    // Scroll back to top on route change so the new page reads from the top.
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' })
    }
  }

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-40 transition-colors duration-300',
        scrolled
          ? 'bg-background/85 backdrop-blur-md border-b border-border'
          : 'bg-transparent border-b border-transparent',
      )}
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Wordmark */}
        <button
          onClick={() => go('home')}
          className="group flex items-center gap-2"
          aria-label="Sonant home"
        >
          <span
            aria-hidden
            className="flex h-7 w-7 items-center justify-center rounded-full border border-foreground/30 transition-colors group-hover:border-foreground"
          >
            <span className="block h-1.5 w-1.5 rounded-full bg-foreground" />
          </span>
          <span className="text-base font-semibold tracking-tight">
            Sonant
          </span>
        </button>

        {/* Desktop nav */}
        <div className="hidden items-center gap-1 md:flex">
          {NAV_ITEMS.map((item) => {
            const active = route === item.route
            return (
              <button
                key={item.route}
                onClick={() => go(item.route)}
                className={cn(
                  'relative px-4 py-2 text-sm transition-colors',
                  active
                    ? 'text-foreground'
                    : 'text-muted-foreground hover:text-foreground',
                )}
              >
                {item.label}
                {active && (
                  <motion.span
                    layoutId="nav-active"
                    className="absolute inset-x-3 -bottom-px h-px bg-foreground"
                    transition={
                      reduce
                        ? { duration: 0 }
                        : { type: 'spring', stiffness: 400, damping: 30 }
                    }
                  />
                )}
              </button>
            )
          })}
        </div>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <button
            onClick={() => go('about')}
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Sign in
          </button>
          <button
            onClick={() => go('about')}
            className="rounded-full bg-foreground px-4 py-2 text-sm font-medium text-background transition-transform hover:scale-[1.02] active:scale-[0.98]"
          >
            Start Free
          </button>
        </div>

        {/* Mobile hamburger */}
        <button
          onClick={() => setMobileOpen((v) => !v)}
          className="flex h-10 w-10 items-center justify-center text-foreground md:hidden"
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </nav>

      {/* Mobile dropdown — solid sheet, left-aligned items, no glass */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={
              reduce
                ? { duration: 0 }
                : { duration: 0.2, ease: [0.22, 1, 0.36, 1] }
            }
            className="border-b border-border bg-background md:hidden"
          >
            <div className="flex flex-col gap-1 px-6 py-4">
              {NAV_ITEMS.map((item) => {
                const active = route === item.route
                return (
                  <button
                    key={item.route}
                    onClick={() => go(item.route)}
                    className={cn(
                      'py-3 text-left text-base transition-colors',
                      active
                        ? 'text-foreground'
                        : 'text-muted-foreground',
                    )}
                  >
                    {item.label}
                  </button>
                )
              })}
              <div className="my-2 h-px bg-border" />
              <button
                onClick={() => go('about')}
                className="rounded-full bg-foreground px-4 py-3 text-center text-sm font-medium text-background"
              >
                Start Free
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
