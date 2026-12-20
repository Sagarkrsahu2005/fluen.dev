'use client'

import { useEffect, useState } from 'react'
import type { CatalogEntry } from '@/lib/catalog'

// Dev-only worst-case data for the home component tiles (break-ui). Never active in production:
// the hook returns the real entries unless NODE_ENV is 'development' and ?data= is set.
type Mode = 'demo' | 'worst' | 'one' | 'empty'
const MODES: Mode[] = ['demo', 'worst', 'one', 'empty']

// Realistic worst cases, one failure per row, applied to the real entries so demos still render.
// The schema has no max length for title, description or category, so these are long but plausible.
function worst(entries: CatalogEntry[]): CatalogEntry[] {
  const patch: Record<string, Partial<CatalogEntry>> = {
    'blur-navigation': { title: 'Blur Navigation With Scroll-Direction Awareness', category: 'Navigation and wayfinding' },
    'focus-input': { title: 'Eingabefeldunterstreichungsanimation', category: 'Forms, inputs and validation' },
    'magnetic-button': { description: 'Pulls toward the cursor within 80px, then springs back on a 500ms spring with a 0.2 bounce. Press scales to 0.97 in 160ms and releases in 120ms. Under reduced motion the pull is off and the press dims instead. Works with any button props, including disabled and type.' },
    'text-reveal': { title: 'Tag' },
    'ticker-row': { title: 'Ticker Row (horizontal marquee, pausable)', category: 'Lists and collections' },
    'interface-critic': { title: 'Interface Critic for Hierarchy, Accessibility and Reduced-Motion Reviews' },
  }
  return entries.map((entry) => ({ ...entry, ...patch[entry.slug] }))
}

export function useDevFixture(entries: CatalogEntry[]) {
  const [mode, setMode] = useState<Mode>('demo')
  useEffect(() => {
    if (process.env.NODE_ENV !== 'development') return
    const value = new URLSearchParams(window.location.search).get('data') as Mode | null
    if (value && MODES.includes(value)) setMode(value)
  }, [])
  const data = mode === 'worst' ? worst(entries) : mode === 'one' ? [...entries.filter((e) => e.type === 'component').slice(0, 1), ...entries.filter((e) => e.type !== 'component')] : mode === 'empty' ? entries.filter((e) => e.type !== 'component') : entries
  return { data, mode }
}

export function DevDataToggle({ mode }: { mode: Mode }) {
  if (process.env.NODE_ENV !== 'development') return null
  return (
    <div style={{ position: 'fixed', bottom: 16, left: '50%', transform: 'translateX(-50%)', zIndex: 100, display: 'flex', gap: 2, padding: 3, background: '#ddd', borderRadius: 8, font: '12px system-ui' }}>
      {MODES.map((m) => (
        <a key={m} href={`?data=${m}`} style={{ padding: '4px 10px', borderRadius: 6, color: '#111', background: m === mode ? '#fff' : 'transparent' }}>
          {m === 'demo' ? 'Demo data' : m === 'worst' ? 'Worst case' : m === 'one' ? 'One' : 'Empty'}
        </a>
      ))}
    </div>
  )
}
