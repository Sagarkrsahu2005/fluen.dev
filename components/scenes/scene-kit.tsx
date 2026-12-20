'use client'

import Link from 'next/link'
import type { CSSProperties, ReactNode } from 'react'
import type { SceneTrigger } from './use-scene-trigger'

// Shared parts for the bento scenes: the tile (scene on top, title and one line below, the title
// link stretched over the whole tile), the ghost cursor, and two small timing helpers.

export function SceneTile({ trigger, name, size, href, title, line, children }: {
  trigger: SceneTrigger<HTMLElement>
  name: string
  size: 'hero' | 'tall' | 'wide' | 'small'
  href: string
  title: string
  line: ReactNode
  children: ReactNode
}) {
  return (
    <article ref={trigger.ref} className={`sc-tile is-${size}`} data-phase={trigger.phase} data-snap={trigger.snap || undefined}>
      <div className="sc-scene">
        {children}
        {trigger.motion && (
          <button type="button" className="sc-replay" onClick={trigger.replay} aria-label={`Replay the ${name} scene`} data-scene-own-focus="">
            Replay
          </button>
        )}
      </div>
      <div className="sc-text">
        <h3><Link href={href} className="sc-link">{title}</Link></h3>
        <p>{line}</p>
      </div>
    </article>
  )
}

// A drawn pointer. It moves with transform only; `dur` is the travel time of the current move.
export function Ghost({ x, y, show, press = false, dur = 360 }: { x: number; y: number; show: boolean; press?: boolean; dur?: number }) {
  return (
    <span
      className="sc-ghost"
      aria-hidden="true"
      data-show={show || undefined}
      data-press={press || undefined}
      style={{ transform: `translate(${x}px, ${y}px)`, '--sc-ghost-dur': `${dur}ms` } as CSSProperties}
    >
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none"><path d="M3 2v14l4-4 3 6 2-1-3-6h6z" fill="var(--fg)" stroke="#111210" strokeWidth="1.2" strokeLinejoin="round" /></svg>
    </span>
  )
}

// Runs callbacks at ms offsets. Returns a cancel function.
export function sequence(steps: [number, () => void][]) {
  const timers = steps.map(([at, fn]) => window.setTimeout(fn, at))
  return () => timers.forEach(window.clearTimeout)
}

const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2)
export const easeOut = (t: number) => 1 - (1 - t) ** 3

// Tweens a number on animation frames. Returns a cancel function.
export function tween(from: number, to: number, ms: number, onFrame: (v: number) => void, ease = easeInOut) {
  let raf = 0
  const start = performance.now()
  const frame = (now: number) => {
    const t = Math.min(1, (now - start) / ms)
    onFrame(from + (to - from) * ease(t))
    if (t < 1) raf = requestAnimationFrame(frame)
  }
  raf = requestAnimationFrame(frame)
  return () => cancelAnimationFrame(raf)
}

// A point inside `target`, in px relative to `scene`. fx and fy are fractions of the target's box.
export function pointIn(scene: HTMLElement | null, target: Element | null, fx = 0.5, fy = 0.5) {
  if (!scene || !target) return { x: 0, y: 0 }
  const s = scene.getBoundingClientRect()
  const t = target.getBoundingClientRect()
  return { x: t.left - s.left + t.width * fx, y: t.top - s.top + t.height * fy }
}
