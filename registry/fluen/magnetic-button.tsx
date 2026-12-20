'use client'

import { useEffect, useRef, type ButtonHTMLAttributes } from 'react'

// Magnetic button. Pulls toward the cursor within `radius` px, then springs back.
// React 19, plain CSS, no other dependencies. MIT, see magnetic-button.LICENSE.

const css = `
.fluen-magnetic-button {
  --fluen-magnetic-bg: #BEF264;
  --fluen-magnetic-fg: #111210;
  --fluen-magnetic-ring: #BEF264;
  --fluen-magnetic-press-duration: 160ms;
  --fluen-magnetic-release-duration: 120ms;
  --fluen-magnetic-ease: cubic-bezier(0.23, 1, 0.32, 1);
  /* Spring for the pull and the return, read by the script. */
  --fluen-magnetic-spring-duration: 500ms;
  --fluen-magnetic-spring-bounce: 0.2;

  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  min-height: 44px;
  padding: 0 20px;
  border: 0;
  border-radius: 0;
  background: var(--fluen-magnetic-bg);
  color: var(--fluen-magnetic-fg);
  font: inherit;
  font-weight: 500;
  cursor: pointer;
  touch-action: manipulation;
  -webkit-tap-highlight-color: transparent;
  transition:
    scale var(--fluen-magnetic-release-duration) var(--fluen-magnetic-ease),
    opacity var(--fluen-magnetic-release-duration) var(--fluen-magnetic-ease);
}
.fluen-magnetic-button:active:not(:disabled) {
  scale: 0.97;
  transition-duration: var(--fluen-magnetic-press-duration);
}
.fluen-magnetic-button:focus-visible {
  outline: 2px solid var(--fluen-magnetic-ring);
  outline-offset: 3px;
}
.fluen-magnetic-button:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}
@media (prefers-reduced-motion: reduce) {
  .fluen-magnetic-button { translate: none !important; }
  .fluen-magnetic-button:active:not(:disabled) { scale: none; opacity: 0.8; }
}
`

export type MagneticButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  /** Distance in px from the button's edge where the pull starts. */
  radius?: number
  /** Share of the cursor's offset from the centre that the button follows. */
  strength?: number
  /** Largest move in px on either axis. */
  max?: number
}

export function MagneticButton({ radius = 80, strength = 0.3, max = 10, className, children, type = 'button', ...props }: MagneticButtonProps) {
  const ref = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const finePointer = matchMedia('(hover: hover) and (pointer: fine)')
    const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)')

    // Spring from duration and bounce (same model as Apple's and Motion's springs, mass 1).
    const style = getComputedStyle(el)
    const duration = (parseFloat(style.getPropertyValue('--fluen-magnetic-spring-duration')) || 500) / 1000
    const bounce = parseFloat(style.getPropertyValue('--fluen-magnetic-spring-bounce')) || 0.2
    const stiffness = (2 * Math.PI / duration) ** 2
    const damping = (4 * Math.PI * (1 - bounce)) / duration

    let x = 0, y = 0, vx = 0, vy = 0, tx = 0, ty = 0
    let frame = 0, last = 0

    const step = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 30)
      last = now
      vx += (stiffness * (tx - x) - damping * vx) * dt
      vy += (stiffness * (ty - y) - damping * vy) * dt
      x += vx * dt
      y += vy * dt
      const settled = Math.abs(tx - x) < 0.01 && Math.abs(ty - y) < 0.01 && Math.abs(vx) < 0.01 && Math.abs(vy) < 0.01
      if (settled) {
        x = tx; y = ty; vx = 0; vy = 0
        frame = 0
      } else {
        frame = requestAnimationFrame(step)
      }
      el.style.translate = x === 0 && y === 0 ? '' : `${x.toFixed(2)}px ${y.toFixed(2)}px`
    }

    const setTarget = (nx: number, ny: number) => {
      tx = nx; ty = ny
      if (!frame) {
        last = performance.now()
        frame = requestAnimationFrame(step)
      }
    }

    const onMove = (event: PointerEvent) => {
      if (!finePointer.matches || reduceMotion.matches || el.disabled) return setTarget(0, 0)
      // Measure without the current offset, so the pull does not feed back into itself.
      const rect = el.getBoundingClientRect()
      const left = rect.left - x, top = rect.top - y
      const dx = event.clientX - (left + rect.width / 2)
      const dy = event.clientY - (top + rect.height / 2)
      const outsideX = Math.max(left - event.clientX, 0, event.clientX - (left + rect.width))
      const outsideY = Math.max(top - event.clientY, 0, event.clientY - (top + rect.height))
      const distance = Math.hypot(outsideX, outsideY)
      if (distance > radius) return setTarget(0, 0)
      const pull = strength * (1 - distance / radius)
      const clamp = (value: number) => Math.max(-max, Math.min(max, value))
      setTarget(clamp(dx * pull), clamp(dy * pull))
    }
    const reset = () => setTarget(0, 0)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', reset)
    window.addEventListener('blur', reset)
    reduceMotion.addEventListener('change', reset)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.documentElement.removeEventListener('pointerleave', reset)
      window.removeEventListener('blur', reset)
      reduceMotion.removeEventListener('change', reset)
      cancelAnimationFrame(frame)
      el.style.translate = ''
    }
  }, [radius, strength, max])

  return (
    <>
      <style href="fluen-magnetic-button" precedence="default">{css}</style>
      <button ref={ref} type={type} className={className ? `fluen-magnetic-button ${className}` : 'fluen-magnetic-button'} {...props}>
        {children}
      </button>
    </>
  )
}
