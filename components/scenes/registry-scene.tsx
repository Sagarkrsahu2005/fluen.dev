'use client'

import type { CSSProperties } from 'react'
import { useBeats, useSceneTrigger } from './use-scene-trigger'
import { SceneTile } from './scene-kit'

// Registry. The item lines of /api/registry, read when the site was built, beside one chip per item.
// A read line steps down the items; each chip lights 40ms after its line is read.
//   0, 220, 400, 560, 700   the read line moves to item 1..5 (transform, 200)   chip i lights +40 (200)
//   960                     the read line fades (150). Rests at about 1150, every chip lit.
// More or fewer items keep the same rhythm: gaps shrink and the last read is never later than 700ms.

export type RegistryExcerpt = { homepage: string; items: { name: string; type: string; dependencies: string[] }[] }

const STEPS = [0, 220, 400, 560, 700]
const at = (i: number, n: number) => (i < STEPS.length && n <= STEPS.length ? STEPS[i] : Math.round(700 * (1 - Math.exp((-2.2 * i) / Math.max(1, n - 1))) / (1 - Math.exp(-2.2))))

export function RegistryScene({ registry }: { registry: RegistryExcerpt }) {
  const items = registry.items
  const marks = [...items.map((_, i) => at(i, items.length)), 960]
  const trigger = useSceneTrigger<HTMLElement>({ duration: 1150 })
  const beat = useBeats(trigger, marks)
  const read = Math.min(beat, items.length) - 1
  const count = items.length
  return (
    <SceneTile
      trigger={trigger}
      name="Registry"
      size="wide"
      href="/docs#registry-api"
      title="A registry the CLI reads"
      line={`/api/registry lists ${count} ${count === 1 ? 'component' : 'components'} in the shadcn registry format.`}
    >
      <div className="sc-registry" aria-hidden="true">
        <div className="sc-json">
          <div className="sc-json-bar">GET /api/registry</div>
          <pre>
            <span>{'{ "name": "fluen", "items": ['}</span>
            <span className="sc-json-items" style={{ '--read': Math.max(read, 0) } as CSSProperties}>
              <i className="sc-readline" data-on={(beat >= 1 && beat <= items.length) || undefined} />
              {items.map((item, i) => (
                <span key={item.name} className="sc-json-line" data-read={i <= read || undefined}>{`  { "name": "${item.name}", … },`}</span>
              ))}
            </span>
            <span>{']}'}</span>
          </pre>
        </div>
        <ul className="sc-chips">
          {items.map((item, i) => <li key={item.name} className="sc-chip is-lightable" data-on={i <= read || undefined}><span>{item.name}</span></li>)}
        </ul>
      </div>
    </SceneTile>
  )
}
