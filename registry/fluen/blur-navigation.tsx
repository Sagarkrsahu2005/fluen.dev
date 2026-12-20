'use client'

import { useEffect, useState, type HTMLAttributes, type RefObject } from 'react'

// Blur navigation. A sticky bar with a blurred backdrop. Slides away while you scroll down
// and comes back as soon as you scroll up. React 19, plain CSS, no other dependencies.
// MIT, see blur-navigation.LICENSE.

const css = `
.fluen-blur-nav {
  --fluen-blur-nav-bg: rgb(17 18 16 / 0.72);
  --fluen-blur-nav-fg: #F3F2EE;
  --fluen-blur-nav-line: #353630;
  --fluen-blur-nav-blur: 12px;
  --fluen-blur-nav-show-duration: 240ms;
  --fluen-blur-nav-hide-duration: 200ms;
  --fluen-blur-nav-line-duration: 150ms;
  --fluen-blur-nav-ease: cubic-bezier(0.23, 1, 0.32, 1);

  position: sticky;
  top: 0;
  z-index: 20;
  color: var(--fluen-blur-nav-fg);
  background: var(--fluen-blur-nav-bg);
  -webkit-backdrop-filter: blur(var(--fluen-blur-nav-blur));
  backdrop-filter: blur(var(--fluen-blur-nav-blur));
  transition: translate var(--fluen-blur-nav-show-duration) var(--fluen-blur-nav-ease);
}
.fluen-blur-nav[data-hidden='true']:not(:focus-within) {
  translate: 0 -100%;
  transition-duration: var(--fluen-blur-nav-hide-duration);
}
/* Bottom line shows once the page has scrolled. */
.fluen-blur-nav::after {
  content: '';
  position: absolute;
  inset: auto 0 0;
  height: 1px;
  background: var(--fluen-blur-nav-line);
  opacity: 0;
  transition: opacity var(--fluen-blur-nav-line-duration) var(--fluen-blur-nav-ease);
}
.fluen-blur-nav[data-scrolled='true']::after { opacity: 1; }
@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  .fluen-blur-nav { --fluen-blur-nav-bg: rgb(17 18 16 / 0.96); }
}
@media (prefers-reduced-motion: reduce) {
  .fluen-blur-nav[data-hidden='true'] { translate: none; }
}
`

export type BlurNavigationProps = HTMLAttributes<HTMLElement> & {
  /** Scroll container to watch. Defaults to the window. */
  scrollRef?: RefObject<HTMLElement | null>
  /** Scroll distance in px before the bar starts hiding. */
  threshold?: number
}

export function BlurNavigation({ scrollRef, threshold = 64, className, children, ...props }: BlurNavigationProps) {
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const container = scrollRef?.current ?? null
    const target: HTMLElement | Window = container ?? window
    const read = () => (container ? container.scrollTop : window.scrollY)
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')
    let last = read()
    let frame = 0

    const update = () => {
      frame = 0
      const y = read()
      const delta = y - last
      setScrolled(y > 0)
      // Ignore tiny moves so trackpad jitter does not flicker the bar.
      if (Math.abs(delta) < 4) return
      if (reduceMotion.matches || y < threshold || delta < 0) setHidden(false)
      else setHidden(true)
      last = y
    }
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update)
    }
    update()
    target.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      target.removeEventListener('scroll', onScroll)
      cancelAnimationFrame(frame)
    }
  }, [scrollRef, threshold])

  return (
    <>
      <style href="fluen-blur-navigation" precedence="default">{css}</style>
      <header
        className={className ? `fluen-blur-nav ${className}` : 'fluen-blur-nav'}
        data-hidden={hidden}
        data-scrolled={scrolled}
        {...props}
      >
        {children}
      </header>
    </>
  )
}
