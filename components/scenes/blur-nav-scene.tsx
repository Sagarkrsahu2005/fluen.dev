'use client'

import { useEffect, useRef, useState } from 'react'
import { BlurNavigation } from '@/registry/fluen/blur-navigation'
import { useSceneTrigger } from './use-scene-trigger'
import { Ghost, SceneTile, sequence, tween } from './scene-kit'

// Hero. The real Blur Navigation inside a browser window, watching a real scroll container.
// The scene scrolls that container; the component does the rest on its own.
//   0     cursor fades in over the page (150)
//   200   page scrolls down 220px (600)  -> the bar slides away (component, 200)
//   1150  page scrolls up 90px (380)     -> the bar comes back (component, 240)
//   1900  cursor fades (150). Rests at about 2100, scrolled, the bar shown with its bottom line.
// Any wheel, touch, key or click inside the window stops the scene and hands the page to the visitor.

const DURATION = 2100

export function BlurNavScene({ host }: { host: string }) {
  const trigger = useSceneTrigger<HTMLElement>({ duration: DURATION, hover: false })
  const scrollRef = useRef<HTMLDivElement>(null)
  const [cursor, setCursor] = useState(false)
  const { phase, run } = trigger

  useEffect(() => {
    const el = scrollRef.current
    if (!el) return
    if (phase === 'armed') { el.scrollTop = 0; return }
    if (phase !== 'play') { setCursor(false); return }
    const cancels: (() => void)[] = []
    let handed = false // the visitor took over: leave the page where they put it
    const stop = () => { handed = true; cancels.forEach((c) => c()); setCursor(false) }
    el.scrollTop = 0
    cancels.push(sequence([
      [0, () => setCursor(true)],
      [200, () => cancels.push(tween(0, 220, 600, (v) => { el.scrollTop = v }))],
      [1150, () => cancels.push(tween(220, 130, 380, (v) => { el.scrollTop = v }))],
      [1900, () => setCursor(false)],
    ]))
    const events = ['wheel', 'touchstart', 'pointerdown', 'keydown'] as const
    events.forEach((type) => el.addEventListener(type, stop, { passive: true }))
    return () => {
      cancels.forEach((c) => c())
      // Cut short (offscreen, or replayed): land on the final frame.
      if (!handed) el.scrollTop = 130
      events.forEach((type) => el.removeEventListener(type, stop))
    }
  }, [phase, run])

  return (
    <SceneTile
      trigger={trigger}
      name="Blur Navigation"
      size="hero"
      href="/components/blur-navigation"
      title="A nav bar that steps aside"
      line="Blur Navigation hides as you scroll down and returns on the way up."
    >
      <div className="sc-browser sc-live" data-scene-own-focus="">
        <div className="sc-browser-bar" aria-hidden="true">
          <span className="sc-dots"><i /><i /><i /></span>
          <span className="sc-url">{host}/components/blur-navigation</span>
        </div>
        <div ref={scrollRef} className="demo-scroll sc-browser-body" tabIndex={0} aria-label="Blur Navigation demo, scrollable">
          <BlurNavigation scrollRef={scrollRef} threshold={24} className="demo-nav">
            <span className="demo-nav-mark">Fluen</span>
            <nav aria-label="Demo"><a href="#top">Components</a><a href="#top">Docs</a></nav>
          </BlurNavigation>
          <div className="demo-page" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((section) => (
              <div className="demo-page-section" key={section}>
                <span className="demo-page-heading" />
                {[92, 100, 84, 96, 60].map((width, line) => <span className="demo-page-line" key={line} style={{ width: `${width - section * 4}%` }} />)}
              </div>
            ))}
          </div>
        </div>
        <Ghost x={0} y={0} show={cursor} />
      </div>
    </SceneTile>
  )
}
