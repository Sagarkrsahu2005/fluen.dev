'use client'

import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { MagneticButton } from '@/registry/fluen/magnetic-button'
import { useSceneTrigger } from './use-scene-trigger'
import { Ghost, SceneTile, easeOut, sequence, tween } from './scene-kit'

// The real Magnetic Button. The drawn cursor sends real pointermove events along its path, so the
// button's own spring does the leaning and the settling.
//   0     cursor fades in at the lower right (150)
//   120   cursor moves to 22px off the button's corner (380) -> the button leans toward it
//   850   cursor moves away (320) -> the button springs back (component spring, 500ms)
//   1300  cursor fades (150). Rests at about 1700.
// While it plays, the visitor's own pointer moves are held back so the two do not fight.
// The pull only exists for a mouse: on touch screens and under reduced motion the scene stays still.

const DURATION = 1700

export function MagneticScene() {
  const trigger = useSceneTrigger<HTMLElement>({ duration: DURATION, hover: false })
  const stageRef = useRef<HTMLDivElement>(null)
  const [ghost, setGhost] = useState({ x: 0, y: 0, show: false })
  const { phase, run } = trigger

  useEffect(() => {
    const stage = stageRef.current
    const button = stage?.querySelector('button')
    if (phase !== 'play' || !stage || !button || !matchMedia('(hover: hover) and (pointer: fine)').matches) {
      setGhost((g) => ({ ...g, show: false }))
      return
    }
    const s = stage.getBoundingClientRect()
    const b = button.getBoundingClientRect()
    const from = { x: s.width - 28, y: s.height - 22 }
    const near = { x: b.right - s.left + 16, y: b.bottom - s.top + 12 }
    // Hold back the visitor's own moves while the scene drives the button.
    const hold = (event: PointerEvent) => { if (event.isTrusted) event.stopImmediatePropagation() }
    window.addEventListener('pointermove', hold, { capture: true })
    const move = (x: number, y: number) => {
      setGhost({ x, y, show: true })
      const r = stage.getBoundingClientRect()
      window.dispatchEvent(new PointerEvent('pointermove', { clientX: r.left + x, clientY: r.top + y }))
    }
    const path = (a: typeof from, b2: typeof from, ms: number) => tween(0, 1, ms, (t) => move(a.x + (b2.x - a.x) * t, a.y + (b2.y - a.y) * t), easeOut)
    const cancels: (() => void)[] = []
    setGhost({ ...from, show: false })
    cancels.push(sequence([
      [0, () => setGhost({ ...from, show: true })],
      [120, () => cancels.push(path(from, near, 380))],
      [850, () => cancels.push(path(near, from, 320))],
      [1300, () => setGhost((g) => ({ ...g, show: false }))],
    ]))
    return () => {
      cancels.forEach((c) => c())
      window.removeEventListener('pointermove', hold, { capture: true })
      // Leave the button at rest: one move far away lets its spring settle home.
      window.dispatchEvent(new PointerEvent('pointermove', { clientX: -9999, clientY: -9999 }))
    }
  }, [phase, run])

  return (
    <SceneTile
      trigger={trigger}
      name="Magnetic Button"
      size="small"
      href="/components/magnetic-button"
      title="A button that leans in"
      line="Magnetic Button follows a mouse within 80px, then springs back."
    >
      <div ref={stageRef} className="sc-center">
        {/* The pull zone: 80px around the button's edge, the component's default radius. */}
        <span className="sc-zone" aria-hidden="true" style={{ '--w': '118px', '--h': '44px' } as CSSProperties}><span>80px</span></span>
        <span className="sc-live" data-scene-own-focus=""><MagneticButton style={{ width: 118 }}>Press me</MagneticButton></span>
        {/* Moves every frame while it plays, so no transition of its own. */}
        <Ghost x={ghost.x} y={ghost.y} show={ghost.show} dur={0} />
      </div>
    </SceneTile>
  )
}
