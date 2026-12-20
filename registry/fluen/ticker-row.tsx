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
  min-width: 44px;
  min-height: 32px;
  padding: 0 10px;
  border: 1px solid var(--fluen-ticker-line);
  border-radius: 0;
  background: transparent;
  color: var(--fluen-ticker-muted);
  font: inherit;
  font-size: 12px;
  cursor: pointer;
}
.fluen-ticker-toggle:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
@keyframes fluen-ticker {
  to { translate: -50% 0; }
}
@media (prefers-reduced-motion: reduce) {
  .fluen-ticker-rail { animation: none; }
  .fluen-ticker-viewport { overflow-x: auto; mask-image: none; }
  .fluen-ticker-rail { margin-inline-start: 0; }
  .fluen-ticker-list[aria-hidden='true'], .fluen-ticker-toggle { display: none; }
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
  const [duration, setDuration] = useState<string | undefined>(undefined)

  // Duration follows the content width, so the speed stays the same whatever the items are.
  useEffect(() => {
    const list = listRef.current
    if (!list || !('ResizeObserver' in window)) return
    const observer = new ResizeObserver(() => setDuration(`${(list.offsetWidth / speed).toFixed(2)}s`))
    observer.observe(list)
    return () => observer.disconnect()
  }, [speed])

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
      <div ref={rootRef} className={className ? `fluen-ticker ${className}` : 'fluen-ticker'} data-play={play} data-paused={paused} data-offscreen={offscreen} style={style}>
        <div className="fluen-ticker-viewport">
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
        {play === 'auto' && (
          <button type="button" className="fluen-ticker-toggle" aria-pressed={paused} onClick={() => setPaused(!paused)}>
            {paused ? 'Play' : 'Pause'}
          </button>
        )}
      </div>
    </>
  )
}
