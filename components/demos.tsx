'use client'

import { useRef, useState, type ComponentType } from 'react'
import { MagneticButton } from '@/registry/fluen/magnetic-button'
import { BlurNavigation } from '@/registry/fluen/blur-navigation'
import { TextReveal } from '@/registry/fluen/text-reveal'
import { TickerRow } from '@/registry/fluen/ticker-row'
import { FocusInput } from '@/registry/fluen/focus-input'

// One demo per registry component. `variant` is 'card' in the gallery and 'page' on the item page.
// Demos use the real components with their default styles; they show placeholder shapes, not invented content.
export type DemoProps = { variant: 'card' | 'page' }

function MagneticButtonDemo({ variant }: DemoProps) {
  return <div className="demo-center"><MagneticButton>{variant === 'page' ? 'Move the cursor close' : 'Press me'}</MagneticButton></div>
}

function BlurNavigationDemo({ variant }: DemoProps) {
  const scrollRef = useRef<HTMLDivElement>(null)
  return (
    <div ref={scrollRef} className="demo-scroll" tabIndex={0} aria-label="Scrollable demo">
      <BlurNavigation scrollRef={scrollRef} threshold={24} className="demo-nav">
        <span className="demo-nav-mark">Fluen</span>
        <nav aria-label="Demo"><a href="#top">Components</a>{variant === 'page' && <a href="#top">Skills</a>}<a href="#top">Docs</a></nav>
      </BlurNavigation>
      <p className="demo-hint">{variant === 'page' ? 'Scroll inside this box. The bar hides going down and returns going up.' : 'Scroll here'}</p>
      {/* A mini page: heading and text lines drawn in surface tokens, long enough to scroll. */}
      <div className="demo-page" aria-hidden="true">
        {[0, 1, 2, 3, 4].map((section) => (
          <div className="demo-page-section" key={section}>
            <span className="demo-page-heading" />
            {[92, 100, 84, 96, 60].map((width, line) => <span className="demo-page-line" key={line} style={{ width: `${width - section * 4}%` }} />)}
          </div>
        ))}
      </div>
    </div>
  )
}

function TextRevealDemo({ variant }: DemoProps) {
  // Remounting with a new key plays the reveal again.
  const [run, setRun] = useState(0)
  return (
    <div className="demo-center demo-text">
      <TextReveal key={run} as={variant === 'page' ? 'h2' : 'p'} text="Each word fades in once, when the text scrolls into view." />
      <button type="button" className="demo-replay" onClick={() => setRun(run + 1)}>Replay</button>
    </div>
  )
}

const tickerItems = ['Magnetic Button', 'Blur Navigation', 'Text Reveal', 'Ticker Row', 'Focus Input'].map((name) => <span className="demo-ticker-item">{name}</span>)

function TickerRowDemo({ variant }: DemoProps) {
  return (
    <div className="demo-center demo-wide">
      <TickerRow items={tickerItems} label="Fluen components" play={variant === 'card' ? 'hover' : 'auto'} />
    </div>
  )
}

function FocusInputDemo({ variant }: DemoProps) {
  return (
    <div className="demo-center demo-wide">
      <FocusInput label="Email" type="email" name={`demo-email-${variant}`} autoComplete="off" placeholder="you@example.com" />
    </div>
  )
}

export const demos: Record<string, ComponentType<DemoProps>> = {
  'magnetic-button': MagneticButtonDemo,
  'blur-navigation': BlurNavigationDemo,
  'text-reveal': TextRevealDemo,
  'ticker-row': TickerRowDemo,
  'focus-input': FocusInputDemo,
}
