'use client'

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react'

// Ticker row. A row of items that scrolls sideways at a constant speed and loops without a seam.
// Pauses on hover, on focus, offscreen, and with its own pause button. Under reduced motion it does
// not move and the row scrolls by hand. React 19, plain CSS, no other dependencies.
// MIT, see ticker-row.LICENSE.

const css = `
.fluen-ticker {
  --fluen-ticker-fg: #F3F2EE;
  --fluen-ticker-muted: #B5B6AE;
  --fluen-ticker-line: #353630;
  --fluen-ticker-gap: 32px;
  --fluen-ticker-ease: linear;
  --fluen-ticker-duration: 20s;
  --fluen-ticker-fade: 48px;
  --fluen-ticker-press-duration: 160ms;
  --fluen-ticker-release-duration: 120ms;
  --fluen-ticker-press-ease: cubic-bezier(0.23, 1, 0.32, 1);

  position: relative;
  display: flex;
  align-items: center;
  gap: 12px;
  color: var(--fluen-ticker-fg);
}
.fluen-ticker-viewport {
  flex: 1;
  min-width: 0;
  overflow: hidden;
  mask-image: linear-gradient(to right, transparent, #000 var(--fluen-ticker-fade), #000 calc(100% - var(--fluen-ticker-fade)), transparent);
}
.fluen-ticker-rail {
  display: flex;
  width: max-content;
  /* Start clear of the edge fade. A margin is outside the rail's width, so the -50% loop stays seamless. */
  margin-inline-start: var(--fluen-ticker-fade);
  animation: fluen-ticker var(--fluen-ticker-duration) var(--fluen-ticker-ease) infinite;
}
.fluen-ticker-list {
  display: flex;
  align-items: center;
  gap: var(--fluen-ticker-gap);
  margin: 0;
  padding: 0 var(--fluen-ticker-gap) 0 0;
  list-style: none;
  white-space: nowrap;
}
.fluen-ticker[data-paused='true'] .fluen-ticker-rail,
.fluen-ticker[data-offscreen='true'] .fluen-ticker-rail,
.fluen-ticker:focus-within .fluen-ticker-rail { animation-play-state: paused; }
@media (hover: hover) and (pointer: fine) {
  .fluen-ticker[data-play='auto'] .fluen-ticker-viewport:hover .fluen-ticker-rail { animation-play-state: paused; }
  .fluen-ticker[data-play='hover']:not(:hover) .fluen-ticker-rail { animation-play-state: paused; }
}
@media not ((hover: hover) and (pointer: fine)) {
  .fluen-ticker[data-play='hover'] .fluen-ticker-rail { animation-play-state: paused; }
}
.fluen-ticker-toggle {
  flex: none;
  /* Fits "Pause" and "Play" alike, so the row does not jump when the label changes. */
  min-width: 60px;
  min-height: 32px;
  padding: 0 10px;
  border: 1px solid var(--fluen-ticker-line);
  border-radius: 0;
  background: transparent;
  color: var(--fluen-ticker-muted);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
  -webkit-tap-highlight-color: transparent;
  transition: scale var(--fluen-ticker-release-duration) var(--fluen-ticker-press-ease);
}
.fluen-ticker-toggle:active { scale: 0.97; transition-duration: var(--fluen-ticker-press-duration); }
.fluen-ticker-toggle:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
@keyframes fluen-ticker {
  to { translate: -50% 0; }
}
.fluen-ticker-hint {
  display: none;
  flex: none;
  color: var(--fluen-ticker-muted);
  font-size: 12px;
  white-space: nowrap;
}
@media (prefers-reduced-motion: reduce) {
  .fluen-ticker-rail { animation: none; margin-inline-start: 0; }
  .fluen-ticker-list[aria-hidden='true'], .fluen-ticker-toggle { display: none; }
  /* A still row you scroll by hand. While more is hidden to the right, a fade edge and a hint say so. */
  .fluen-ticker-viewport { overflow-x: auto; mask-image: none; }
  .fluen-ticker[data-more='true'] .fluen-ticker-viewport {
    mask-image: linear-gradient(to right, #000 calc(100% - var(--fluen-ticker-fade)), transparent);
  }
  .fluen-ticker[data-more='true'] .fluen-ticker-hint { display: block; }
}
`

export type TickerRowProps = {
  /** Items in the row. Each one is wrapped in an <li>. */
  items: ReactNode[]
  /** Speed in px per second. */
  speed?: number
  /** 'auto' plays on its own. 'hover' plays only while a fine pointer is over it. */
  play?: 'auto' | 'hover'
  /** Accessible name for the list. */
  label?: string
  className?: string
}

export function TickerRow({ items, speed = 40, play = 'auto', label = 'Ticker', className }: TickerRowProps) {
  const rootRef = useRef<HTMLDivElement>(null)
  const listRef = useRef<HTMLUListElement>(null)
  const [paused, setPaused] = useState(false)
  const [offscreen, setOffscreen] = useState(false)
  const [more, setMore] = useState(false)
  const viewportRef = useRef<HTMLDivElement>(null)
  const [duration, setDuration] = useState<string | undefined>(undefined)

  // Duration follows the content width, so the speed stays the same whatever the items are.
  useEffect(() => {
    const list = listRef.current
    if (!list || !('ResizeObserver' in window)) return
    const observer = new ResizeObserver(() => setDuration(`${(list.offsetWidth / speed).toFixed(2)}s`))
    observer.observe(list)
    return () => observer.disconnect()
  }, [speed])

  // Under reduced motion the row scrolls by hand. Track whether anything is still hidden to the right.
  useEffect(() => {
    const viewport = viewportRef.current
    if (!viewport) return
    const measure = () => setMore(viewport.scrollWidth - viewport.clientWidth - viewport.scrollLeft > 1)
    measure()
    viewport.addEventListener('scroll', measure, { passive: true })
    const observer = 'ResizeObserver' in window ? new ResizeObserver(measure) : null
    observer?.observe(viewport)
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
    reduceMotion.addEventListener('change', measure)
    return () => {
      viewport.removeEventListener('scroll', measure)
      observer?.disconnect()
      reduceMotion.removeEventListener('change', measure)
    }
  }, [])

  // Stop work while the row cannot be seen.
  useEffect(() => {
    const root = rootRef.current
    if (!root || !('IntersectionObserver' in window)) return
    const observer = new IntersectionObserver(([entry]) => setOffscreen(!entry.isIntersecting))
    observer.observe(root)
    return () => observer.disconnect()
  }, [])

  const style = duration ? ({ '--fluen-ticker-duration': duration } as CSSProperties) : undefined
  return (
    <>
      <style href="fluen-ticker-row" precedence="default">{css}</style>
      <div ref={rootRef} className={className ? `fluen-ticker ${className}` : 'fluen-ticker'} data-play={play} data-paused={paused} data-offscreen={offscreen} data-more={more} style={style}>
        <div ref={viewportRef} className="fluen-ticker-viewport">
          <div className="fluen-ticker-rail">
            <ul ref={listRef} className="fluen-ticker-list" aria-label={label}>
              {items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
            {/* Second copy makes the loop seamless. Hidden from assistive tech and from tabbing. */}
            <ul className="fluen-ticker-list" aria-hidden="true" inert>
              {items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
          </div>
        </div>
        <span className="fluen-ticker-hint" aria-hidden="true">Scroll →</span>
        {play === 'auto' && (
          <button type="button" className="fluen-ticker-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>
            {paused ? 'Play' : 'Pause'}
          </button>
        )}
      </div>
    </>
  )
}
