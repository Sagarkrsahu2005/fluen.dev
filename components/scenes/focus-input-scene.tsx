'use client'

import { useEffect, useRef, useState } from 'react'
import { FocusInput } from '@/registry/fluen/focus-input'
import { useBeats, useSceneTrigger } from './use-scene-trigger'
import { Ghost, SceneTile, pointIn } from './scene-kit'

// The real Focus Input. Its label does not float and it draws no ring: on focus the label brightens
// and an accent underline grows from the point that was clicked. The scene shows exactly that.
// The drawn click must not take the visitor's focus, so the scene sets the component's own origin
// variable and turns on its focused look with an attribute; the transition is the component's
// (220ms, its ease-out). A real click or Tab into the field hands it back to the browser's focus.
//   0     cursor fades in at the lower right (150)
//   80    cursor moves to the field, 62% across (360)
//   480   press (120) -> label brightens, underline grows from that point (component, 220)
//   760   cursor fades (150). Rests at about 1000, the underline drawn.

const MARKS = [0, 80, 480, 600, 760]
const DURATION = 1000

export function FocusInputScene() {
  const trigger = useSceneTrigger<HTMLElement>({ duration: DURATION, hover: false })
  const beat = useBeats(trigger, MARKS)
  const stageRef = useRef<HTMLDivElement>(null)
  const [points, setPoints] = useState({ from: { x: 0, y: 0 }, to: { x: 0, y: 0 } })
  const [real, setReal] = useState(false) // the visitor focused the field: real focus wins
  const { phase, run } = trigger

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || phase !== 'play') return
    setReal(false)
    const input = stage.querySelector('input')
    const s = stage.getBoundingClientRect()
    const to = pointIn(stage, input, 0.62, 0.55)
    setPoints({ from: { x: s.width - 28, y: s.height - 18 }, to })
    // The component sets this same variable from a real click.
    const line = stage.querySelector<HTMLElement>('.fluen-focus-input-line')
    const field = stage.querySelector('.fluen-focus-input-field')
    if (line && field) line.style.setProperty('--fluen-focus-origin', `${Math.round(to.x - pointIn(stage, field, 0, 0).x)}px`)
  }, [phase, run])

  const pressed = beat >= 3
  const forced = !real && pressed
  const at = beat >= 2 ? points.to : points.from
  return (
    <SceneTile
      trigger={trigger}
      name="Focus Input"
      size="small"
      href="/components/focus-input"
      title="Focus starts where you click"
      line="Focus Input grows its underline from the click point."
    >
      <div ref={stageRef} className="sc-center sc-focus" data-scene-focus={forced || undefined}>
        <span className="sc-live sc-focus-field" data-scene-own-focus="">
          <FocusInput label="Email" type="email" name="scene-email" autoComplete="off" placeholder="you@example.com" onFocus={() => setReal(true)} />
        </span>
        <Ghost x={at.x} y={at.y} show={phase === 'play' && beat >= 1 && beat < 5} press={beat === 3} />
      </div>
    </SceneTile>
  )
}
