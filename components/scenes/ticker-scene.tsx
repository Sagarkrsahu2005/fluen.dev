'use client'

import { useEffect, useRef, useState } from 'react'
import { TickerRow } from '@/registry/fluen/ticker-row'
import { useBeats, useSceneTrigger } from './use-scene-trigger'
import { Ghost, SceneTile, pointIn } from './scene-kit'

// The real Ticker Row with the registry's component names. Its rail is the component's own linear
// animation. On the home page it only runs while the scene plays, so nothing loops: at rest the
// scene holds the rail where it stopped. The row's Pause button is not needed for that and is hidden
// here (it is on the component page).
//   0     the row slides (component rail)
//   1300  cursor glides onto the row (300)
//   1600  the row pauses under it, as it does on hover
//   2000  cursor fades (150). Rests at about 2200, paused.

const MARKS = [0, 1300, 1600, 2000]
const DURATION = 2200

export function TickerScene({ names }: { names: string[] }) {
  const trigger = useSceneTrigger<HTMLElement>({ duration: DURATION, hover: false })
  const beat = useBeats(trigger, MARKS)
  const stageRef = useRef<HTMLDivElement>(null)
  const [points, setPoints] = useState({ from: { x: 0, y: 0 }, to: { x: 0, y: 0 } })
  const { phase, run } = trigger

  useEffect(() => {
    const stage = stageRef.current
    if (!stage || phase !== 'play') return
    const s = stage.getBoundingClientRect()
    setPoints({ from: { x: s.width - 24, y: s.height - 16 }, to: pointIn(stage, stage.querySelector('.fluen-ticker-viewport'), 0.55, 0.6) })
  }, [phase, run])

  const running = phase === 'play' && beat >= 1 && beat < 3
  return (
    <SceneTile
      trigger={trigger}
      name="Ticker Row"
      size="small"
      href="/components/ticker-row"
      title="A ticker that waits for you"
      line="Ticker Row slides one way and pauses on hover or focus."
    >
      <div ref={stageRef} className="sc-center sc-ticker" data-running={running || undefined}>
        <span className="sc-live sc-ticker-row" data-scene-own-focus="">
          <TickerRow items={names.map((name) => <span key={name} className="sc-chip">{name}</span>)} label="Fluen components" speed={70} />
        </span>
        <Ghost x={beat >= 2 ? points.to.x : points.from.x} y={beat >= 2 ? points.to.y : points.from.y} show={phase === 'play' && beat >= 2 && beat < 4} dur={300} />
      </div>
    </SceneTile>
  )
}
