'use client'

import { FileCode2, FileText } from 'lucide-react'
import { useBeats, useSceneTrigger } from './use-scene-trigger'
import { SceneTile } from './scene-kit'

// License. Two file cards stacked: the component on top, its license behind. The license slides out
// from behind it and the MIT mark settles on it.
//   0     MIT mark fades (decoration, 200)
//   150   the .LICENSE card slides out to the right and down (320, transform only)
// Rests at about 500.

const MARKS = [0, 150]

export function LicenseScene() {
  const trigger = useSceneTrigger<HTMLElement>({ duration: 520 })
  const beat = useBeats(trigger, MARKS)
  return (
    <SceneTile
      trigger={trigger}
      name="License"
      size="small"
      href="/docs#licensing"
      title="MIT, with the file"
      line="Free components include the license file."
    >
      <div className="sc-license" aria-hidden="true">
        <div className="sc-file is-back" data-on={beat >= 2 || undefined}>
          <FileText size={15} /><span>magnetic-button.LICENSE</span>
          <b className="sc-mit" data-on={beat >= 1 || undefined}>MIT</b>
        </div>
        <div className="sc-file is-front"><FileCode2 size={15} /><span>magnetic-button.tsx</span></div>
      </div>
    </SceneTile>
  )
}
