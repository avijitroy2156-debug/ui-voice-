'use client'

import { useEffect, useRef } from 'react'
import { useReducedMotion } from 'framer-motion'

type Props = {
  bars?: number
  className?: string
  /** Whether the waveform is actively "playing" (animating). */
  active?: boolean
}

/**
 * Animated audio waveform. Renders N vertical bars whose heights are
 * driven imperatively in a rAF loop that composes several sine waves
 * (no React state churn, so 56+ bars stay smooth). Heights are written
 * via direct DOM style mutations (transform / opacity only).
 *
 * Reduced motion users see a static symmetric waveform silhouette.
 */
export function Waveform({ bars = 56, className, active = true }: Props) {
  const reduce = useReducedMotion()
  const barRefs = useRef<(HTMLSpanElement | null)[]>([])

  useEffect(() => {
    if (reduce || !active) return
    let raf = 0
    let last = performance.now()
    let phase = 0
    const tick = (now: number) => {
      const dt = Math.min((now - last) / 1000, 0.05)
      last = now
      phase += dt
      // Composing sine waves at different frequencies + phases gives an
      // organic, non-repeating feel.
      for (let i = 0; i < bars; i++) {
        const t = i / bars
        const a = Math.sin(phase * 2.2 + t * 6.0) * 0.5
        const b = Math.sin(phase * 1.4 + t * 12.0 + 1.5) * 0.3
        const c = Math.sin(phase * 3.1 + t * 3.0 + 3.0) * 0.2
        const amp = 0.18 + Math.abs(a + b + c) * 0.82
        const el = barRefs.current[i]
        if (el) {
          el.style.transform = `scaleY(${amp.toFixed(3)})`
          el.style.opacity = `${0.35 + amp * 0.65}`
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [reduce, active, bars])

  return (
    <div
      className={`flex items-center justify-center gap-[3px] ${className ?? ''}`}
      aria-hidden
    >
      {Array.from({ length: bars }).map((_, i) => {
        // Static fallback heights — symmetric, gently tapered.
        const t = i / (bars - 1)
        const center = 1 - Math.abs(t - 0.5) * 2
        const rest = 0.12 + center * 0.4
        return (
          <span
            key={i}
            ref={(el) => {
              barRefs.current[i] = el
            }}
            className="block w-[2px] flex-1 origin-center bg-foreground"
            style={{
              height: '100%',
              transform: reduce ? `scaleY(${rest})` : 'scaleY(0.2)',
              opacity: reduce ? 0.5 : 0.35,
              transition: reduce ? 'none' : 'opacity 240ms ease-out',
              borderRadius: '2px',
            }}
          />
        )
      })}
    </div>
  )
}
