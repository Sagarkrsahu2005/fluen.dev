'use client'

import { useLayoutEffect, useRef, useState, type CSSProperties, type ElementType, type HTMLAttributes } from 'react'

// Text reveal. Words fade and rise into place one after another, once, when the text scrolls into view.
// React 19, plain CSS, no other dependencies. MIT, see text-reveal.LICENSE.

const css = `
.fluen-text-reveal {
  --fluen-reveal-duration: 300ms;
  --fluen-reveal-ease: cubic-bezier(0.23, 1, 0.32, 1);
  --fluen-reveal-distance: 0.4em;
  --fluen-reveal-color: currentColor;
  color: var(--fluen-reveal-color);
}
.fluen-text-reveal-sr {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  padding: 0;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.fluen-text-reveal-word {
  display: inline-block;
  transition:
    opacity var(--fluen-reveal-duration) var(--fluen-reveal-ease),
    translate var(--fluen-reveal-duration) var(--fluen-reveal-ease);
  transition-delay: var(--fluen-reveal-delay, 0ms);
}
/* Words are visible by default. The script sets data-state="waiting" after it loads, and only when
   reduced motion is off. Without JS, or with reduced motion, the text shows plainly. */
@media (prefers-reduced-motion: no-preference) {
  .fluen-text-reveal[data-state='waiting'] .fluen-text-reveal-word {
    opacity: 0;
    translate: 0 calc(var(--fluen-reveal-distance) * var(--fluen-reveal-rise, 1));
  }
}
@media (prefers-reduced-motion: reduce) {
  .fluen-text-reveal-word { opacity: 1; translate: none; transition: none; }
}
`

export type TextRevealProps = HTMLAttributes<HTMLElement> & {
  /** The text to reveal. Words are split on spaces. */
  text: string
  /** Element to render, e.g. 'h2' or 'p'. */
  as?: ElementType
  /** Delay between words in ms before easing off. */
  stagger?: number
  /** Longest total delay in ms, however many words there are. */
  maxDelay?: number
  /** Share of the element that must be visible before it plays (0 to 1). */
  threshold?: number
}

// The first gaps are close to `stagger`, later ones shrink, and the total never passes `maxDelay`.
// Long lines finish on time and the cascade does not look mechanical.
function revealDelay(index: number, stagger: number, maxDelay: number) {
  return Math.round(maxDelay * (1 - Math.exp((-stagger * index) / maxDelay)))
}

// The opening words rise the full distance; later words rise up to 40% less, so the line lands as one wave.
function riseFor(index: number, count: number) {
  return count > 1 ? (1 - (0.4 * index) / (count - 1)).toFixed(2) : '1'
}

export function TextReveal({ text, as: Tag = 'p', stagger = 40, maxDelay = 400, threshold = 0.2, className, ...props }: TextRevealProps) {
  const ref = useRef<HTMLElement>(null)
  const [state, setState] = useState<'static' | 'waiting' | 'shown'>('static')

  // Runs after hydration and before the browser paints, so the hidden state never exists without JS.
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setState('waiting')
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setState('shown')
        observer.disconnect()
      }
    }, { threshold })
    observer.observe(el)
    return () => observer.disconnect()
  }, [threshold])

  const words = text.split(/\s+/).filter(Boolean)
  return (
    <>
      <style href="fluen-text-reveal" precedence="default">{css}</style>
      <Tag ref={ref} className={className ? `fluen-text-reveal ${className}` : 'fluen-text-reveal'} data-state={state} {...props}>
        <span className="fluen-text-reveal-sr">{text}</span>
        <span aria-hidden="true">
          {words.map((word, i) => (
            <span key={i}>
              <span className="fluen-text-reveal-word" style={{ '--fluen-reveal-delay': `${revealDelay(i, stagger, maxDelay)}ms`, '--fluen-reveal-rise': riseFor(i, words.length) } as CSSProperties}>{word}</span>
              {i < words.length - 1 ? ' ' : null}
            </span>
          ))}
        </span>
      </Tag>
    </>
  )
}
