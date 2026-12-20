'use client'

import Link from 'next/link'
import type { CatalogEntry } from '@/lib/catalog'
import { demos } from '@/components/demos'
import { CopyButton } from '@/components/copy-button'
import { installCommand } from '@/lib/site'

// Home page component grid. Every tile opens its component page: the name is a link whose ::after
// covers the tile. The demo area and the Copy install button sit above that layer (z-index: 1),
// so they stay interactive and never open the page. No link or button is nested in another.

// What to try in each demo. `touch` replaces it on touch screens and `reduce` under reduced motion,
// where some demos stop moving. Unknown components get "Try it".
type Hint = { fine: string; touch?: string; reduce?: string }
const hints: Record<string, Hint> = {
  'blur-navigation': { fine: 'Try it · scroll inside', reduce: 'Reduced motion · the bar stays put' },
  'magnetic-button': { fine: 'Try it · move the cursor close', touch: 'Try it · press', reduce: 'Try it · press' },
  'text-reveal': { fine: 'Try it · press replay', reduce: 'Reduced motion · text shows at once' },
  'focus-input': { fine: 'Try it · click the field', touch: 'Try it · tap the field' },
  'ticker-row': { fine: 'Try it · hover to play', touch: 'Open to see it play', reduce: 'Try it · scroll sideways' },
}

const FEATURED = 'blur-navigation'

function ComponentTile({ entry, featured, spanClass }: { entry: CatalogEntry; featured?: boolean; spanClass?: string }) {
  const Demo = demos[entry.slug]
  const hint: Hint = hints[entry.slug] ?? { fine: 'Try it' }
  const nameId = `tile-${entry.slug}`
  return (
    <article className={`ctile${featured ? ' ctile-featured' : ''}${spanClass ? ` ${spanClass}` : ''}`} aria-labelledby={nameId}>
      <div className="ctile-foot">
        <div className="ctile-head">
          <h3 id={nameId}><Link className="ctile-link" href={`/components/${entry.slug}`}>{entry.title}</Link></h3>
          {/* Looks like a link and opens the page through the stretched name link. Not a second tab stop. */}
          <span className="ctile-open" aria-hidden="true">Open <span className="ctile-arrow">→</span></span>
        </div>
        <p className="ctile-desc" title={entry.description}>{entry.description}</p>
        <div className="ctile-meta">
          <span className="ctile-tags">
            <span title={entry.category}>{entry.category}</span>
            {entry.free && <span className="ctile-free">Free</span>}
          </span>
          {entry.free && (
            <span className="ctile-copy">
              <CopyButton value={installCommand(entry.slug)} label={`Copy install command for ${entry.title}`}>Copy install</CopyButton>
            </span>
          )}
        </div>
      </div>
      {/* After the footer in the DOM so Tab reaches the name and Copy install first; CSS order puts it on top. */}
      <div className="ctile-demo">
        <span className="ctile-hint" aria-hidden="true">
          <span className="ctile-hint-fine">{hint.fine}</span>
          <span className="ctile-hint-touch">{hint.touch ?? hint.fine}</span>
          {hint.reduce && <span className="ctile-hint-reduce">{hint.reduce}</span>}
        </span>
        {Demo ? <Demo variant="card" /> : null}
      </div>
    </article>
  )
}

function InstallTile({ entry, reactOnly }: { entry: CatalogEntry; reactOnly: boolean }) {
  const command = installCommand(entry.slug)
  return (
    <article className="ctile ctile-install" aria-labelledby="tile-install">
      <div className="ctile-install-body">
        <span className="ctile-install-label">Install</span>
        <h3 id="tile-install">Add {entry.title} with the shadcn CLI.</h3>
        {/* The two files the registry item writes (lib/registry.ts). */}
        <div className="ctile-install-files">
          <span>Adds 2 files</span>
          <code>components/fluen/{entry.slug}.tsx</code>
          <code>components/fluen/{entry.slug}.LICENSE</code>
        </div>
      </div>
      {/* The action group sits at the foot, level with the footers of the tiles beside it. */}
      <div className="ctile-install-action">
        <code className="ctile-command">{command}</code>
        <div className="ctile-install-actions">
          <CopyButton value={command} label={`Copy install command for ${entry.title}`}>Copy</CopyButton>
          {reactOnly && <p className="ctile-install-note">React only. No extra packages.</p>}
        </div>
      </div>
    </article>
  )
}

// Span the last tile so every row is full: 3 columns on desktop, 2 on tablet.
// The featured tile takes 2 cells on desktop and a full row on tablet; the install tile takes 1.
function lastSpan(restCount: number, hasInstall: boolean) {
  const install = hasInstall ? 1 : 0
  const desktopCells = 2 + install + restCount
  const desktop = desktopCells % 3 === 1 ? 'span-d-3' : desktopCells % 3 === 2 ? 'span-d-2' : ''
  const tablet = (install + restCount) % 2 === 1 ? 'span-t-2' : ''
  return [desktop, tablet].filter(Boolean).join(' ')
}

export function HomeBento({ components }: { components: CatalogEntry[] }) {
  if (!components.length) return null
  const featured = components.find((entry) => entry.slug === FEATURED) ?? components[0]
  const rest = components.filter((entry) => entry !== featured)
  // Checked against the data on every build: the line only shows while no component needs a package.
  const reactOnly = components.every((entry) => entry.dependencies.length === 0)
  return (
    <div className="ctiles">
      <ComponentTile entry={featured} featured />
      {featured.free && <InstallTile entry={featured} reactOnly={reactOnly} />}
      {rest.map((entry, i) => <ComponentTile key={entry.slug} entry={entry} spanClass={i === rest.length - 1 ? lastSpan(rest.length, featured.free) : undefined} />)}
    </div>
  )
}
