'use client'

import type { CSSProperties } from 'react'
import { Check, File, Folder } from 'lucide-react'
import { installCommand } from '@/lib/site'
import { useBeats, useSceneTrigger } from './use-scene-trigger'
import { SceneTile } from './scene-kit'

// Install. The real command (site URL from lib/site.ts) appears in a terminal one character at a time
// (opacity only), then the CLI's real output, then the two files it creates drop into a file tree.
//   0     command characters appear, 10ms apart (about 900ms for this command)
//   960   "✔ Checking registry." (160)
//   1060  "✔ Created 2 files:" (160)
//   1160  magnetic-button.tsx drops in (240, 6px)        its check at +120
//   1230  magnetic-button.LICENSE drops in (240, 6px)    its check at +120
// Rests at about 1600 with every line shown.

const SLUG = 'magnetic-button'
const MARKS = [0, 960, 1060, 1160, 1230]
const DURATION = 1600

export function InstallScene() {
  const trigger = useSceneTrigger<HTMLElement>({ duration: DURATION })
  const beat = useBeats(trigger, MARKS)
  const command = installCommand(SLUG)
  const chars = [...command]
  return (
    <SceneTile
      trigger={trigger}
      name="Install"
      size="wide"
      href="/docs#installation"
      title="One command, two files"
      line="The shadcn CLI adds the component and its MIT license."
    >
      <div className="sc-install" aria-hidden="true">
        <div className="sc-term">
          <div className="sc-term-bar"><span className="sc-dots"><i /><i /><i /></span><span>my-app</span></div>
          <div className="sc-term-body">
            <p className="sc-term-cmd" data-on={beat >= 1 || undefined}>
              <span className="sc-sigil">$</span>{' '}
              {chars.map((c, i) => <span key={i} style={{ '--i': i } as CSSProperties}>{c}</span>)}
            </p>
            <p className="sc-term-out" data-on={beat >= 2 || undefined}><b>✔</b> Checking registry.</p>
            <p className="sc-term-out" data-on={beat >= 3 || undefined}><b>✔</b> Created 2 files:</p>
          </div>
        </div>
        <div className="sc-tree">
          <p className="sc-tree-dir"><Folder size={13} /> my-app</p>
          <p className="sc-tree-dir is-sub"><Folder size={13} /> components/fluen</p>
          {[`${SLUG}.tsx`, `${SLUG}.LICENSE`].map((file, i) => (
            <p key={file} className="sc-tree-file" data-on={beat >= 4 + i || undefined}>
              <File size={13} /> <span>{file}</span> <Check size={13} className="sc-tick" />
            </p>
          ))}
        </div>
      </div>
      <p className="sr-only">{command}</p>
    </SceneTile>
  )
}
