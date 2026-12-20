'use client'

import type { CatalogEntry } from '@/lib/catalog'
import { CopyButton } from '@/components/copy-button'
import { useBeats, useSceneTrigger } from './use-scene-trigger'
import { SceneTile } from './scene-kit'

// Agent skill. A small sign-up screen with three planted problems, the kind Interface Critic's review
// sequence checks for (labels, contrast, an unclear primary action). Pins pop in one after another,
// each with its note and severity, then the real SKILL.md card slides up with a working Copy button.
//   0     pin 1 on the screen (scale 0.9 -> 1 + fade, 220)   its note in the list at +60 (200, 4px)
//   260   pin 2                                note 2 at +60
//   460   pin 3                                note 3 at +60
//   900   SKILL.md card slides up 16px (320). Rests at about 1250.
// The screen is placeholder UI; the findings name what is wrong with it, nothing else.

const MARKS = [0, 60, 260, 320, 460, 520, 900]
const NOTES = [
  { sev: 'High', text: 'Field has no label' },
  { sev: 'High', text: 'Text fails contrast' },
  { sev: 'Medium', text: 'Two primary actions' },
]

function Pin({ n, on }: { n: number; on: boolean }) {
  return <i className="sc-pin" data-on={on || undefined}>{n + 1}</i>
}

export function SkillScene({ entry }: { entry: CatalogEntry }) {
  const trigger = useSceneTrigger<HTMLElement>({ duration: 1250 })
  const beat = useBeats(trigger, MARKS)
  const content = entry.skillContent ?? ''
  // The real file from its first line; the card crops it at the tile's edge.
  const head = content.split('\n').slice(0, 14)
  return (
    <SceneTile
      trigger={trigger}
      name={entry.title}
      size="tall"
      href={`/skills#${entry.slug}`}
      title={`${entry.title} reviews a screen`}
      line="A free SKILL.md that reports findings by severity, each with a fix."
    >
      <div className="sc-skill">
        <div className="sc-mock" aria-hidden="true">
          <div className="sc-mock-head"><span className="sc-bar is-title" /><span className="sc-bar" /></div>
          <div className="sc-mock-field"><span>Email</span><Pin n={0} on={beat >= 1} /></div>
          <p className="sc-mock-faint">By continuing you accept the terms.<Pin n={1} on={beat >= 3} /></p>
          <div className="sc-mock-actions"><span className="sc-mock-btn">Sign up</span><span className="sc-mock-btn">Continue</span><Pin n={2} on={beat >= 5} /></div>
        </div>
        <ol className="sc-notes" aria-label="Findings in this example">
          {NOTES.map((note, i) => (
            <li key={note.text} data-on={beat >= 2 + i * 2 || undefined}>
              <i aria-hidden="true">{i + 1}</i><b data-sev={note.sev}>{note.sev}</b><span>{note.text}</span>
            </li>
          ))}
        </ol>
        <div className="sc-skill-card" data-on={beat >= 7 || undefined}>
          <div className="sc-skill-bar">
            <span>SKILL.md</span>
            <span className="sc-live" data-scene-own-focus=""><CopyButton value={content} label={`Copy ${entry.title} SKILL.md`}>Copy</CopyButton></span>
          </div>
          <pre>{head.join('\n')}</pre>
        </div>
      </div>
    </SceneTile>
  )
}
