'use client'

import { TextReveal } from '@/registry/fluen/text-reveal'
import { useSceneTrigger } from './use-scene-trigger'
import { SceneTile } from './scene-kit'

// The real Text Reveal, remounted for each play. The timing is the component's own: each word fades
// and rises 0.4em over 300ms, the gaps start at 40ms and shrink, and the line lands by about 700ms.
// There is no blur in the component, so the scene has none either.
// Until the tile is armed and played, the same words sit in place, hidden, so nothing shifts.

const TEXT = 'Words arrive once, then stay.'

export function TextRevealScene() {
  const trigger = useSceneTrigger<HTMLElement>({ duration: 800 })
  return (
    <SceneTile
      trigger={trigger}
      name="Text Reveal"
      size="small"
      href="/components/text-reveal"
      title="Text that arrives once"
      line="Text Reveal fades each word up into place, then holds."
    >
      <div className="sc-center sc-reveal">
        {trigger.phase === 'armed'
          ? <p className="sc-reveal-text" style={{ visibility: 'hidden' }}>{TEXT}</p>
          : <TextReveal key={trigger.run} className="sc-reveal-text" text={TEXT} threshold={0} />}
      </div>
    </SceneTile>
  )
}
