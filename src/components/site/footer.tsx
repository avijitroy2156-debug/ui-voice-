'use client'

import { Linkedin, Github, Twitter } from 'lucide-react'
import type { Route } from './navbar'
import { MagneticButton } from './magnetic-button'

type Props = {
  onNavigate: (r: Route) => void
}

const FOOTER_COLUMNS: {
  heading: string
  links: { label: string; route?: Route; href?: string }[]
}[] = [
  {
    heading: 'Product',
    links: [
      { label: 'About Us', route: 'about' },
      { label: 'Products', route: 'home' },
      { label: 'Pricing', route: 'home' },
      { label: 'Contact', route: 'about' },
    ],
  },
  {
    heading: 'Legal',
    links: [
      { label: 'Privacy Policy', href: '#' },
      { label: 'Terms of Service', href: '#' },
      { label: 'Security', href: '#' },
    ],
  },
]

/**
 * Project-rule sticky footer. Sits at the bottom on short pages, pushed
 * down naturally on long pages. Root wrapper in page.tsx is
 * `min-h-screen flex flex-col`, so `mt-auto` does the sticking.
 */
export function Footer({ onNavigate }: Props) {
  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="mx-auto max-w-7xl px-6 py-16 lg:px-8">
        {/* Top row: brand statement + columns */}
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <span
                aria-hidden
                className="flex h-7 w-7 items-center justify-center rounded-full border border-foreground/30"
              >
                <span className="block h-1.5 w-1.5 rounded-full bg-foreground" />
              </span>
              <span className="text-base font-semibold tracking-tight">
                Sonant
              </span>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              AI voice technology built for modern teams. Create, scale, and
              deploy realistic audio experiences from a single platform.
            </p>
            <div className="mt-6">
              <MagneticButton
                onClick={() => onNavigate('about')}
                className="rounded-full border border-foreground/30 px-5 py-2.5 text-sm font-medium text-foreground transition-colors hover:border-foreground hover:bg-foreground hover:text-background"
              >
                Book a demo
              </MagneticButton>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-8 md:col-span-7 md:grid-cols-2">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.heading}>
                <p className="text-xs uppercase tracking-widest text-muted-foreground">
                  {col.heading}
                </p>
                <ul className="mt-4 space-y-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.route ? (
                        <button
                          onClick={() => onNavigate(link.route!)}
                          className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </button>
                      ) : (
                        <a
                          href={link.href}
                          className="text-sm text-foreground/80 transition-colors hover:text-foreground"
                        >
                          {link.label}
                        </a>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom row: copyright + socials */}
        <div className="mt-16 flex flex-col gap-6 border-t border-border pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-xs text-muted-foreground">
            © {new Date().getFullYear()} Sonant. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a
              href="#"
              aria-label="Sonant on X"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
            >
              <Twitter className="h-4 w-4" />
            </a>
            <a
              href="#"
              aria-label="Sonant on LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
            >
              <Linkedin className="h-4 w-4" />
            </a>
            <a
              href="#"
              aria-label="Sonant on GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-border text-muted-foreground transition-colors hover:border-foreground hover:text-foreground"
            >
              <Github className="h-4 w-4" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
