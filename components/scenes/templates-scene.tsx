'use client'

import { useBeats, useSceneTrigger } from './use-scene-trigger'
import { SceneTile } from './scene-kit'

// Templates are not available. Three empty dashed outlines fan apart a little; there is no preview,
// because nothing exists yet.
//   0, 60, 110   outline 1..3 settles into its offset (300 each)
// Rests at about 410.

const MARKS = [0]

export function TemplatesScene() {
  const trigger = useSceneTrigger<HTMLElement>({ duration: 440 })
  const beat = useBeats(trigger, MARKS)
  return (
    <SceneTile
      trigger={trigger}
      name="Templates"
      size="small"
      href="/templates"
      title="Templates, coming later"
      line="Not available yet. Nothing to preview until they exist."
    >
      <div className="sc-templates" data-on={beat >= 1 || undefined} aria-hidden="true">
        <span className="sc-outline is-3" />
        <span className="sc-outline is-2" />
        <span className="sc-outline is-1"><span className="sc-soon">Not available yet</span></span>
      </div>
    </SceneTile>
  )
}
