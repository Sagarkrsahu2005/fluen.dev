'use client'

import Link from 'next/link'
import type { ReactNode } from 'react'
import type { CatalogEntry } from '@/lib/catalog'
import { demos } from '@/components/demos'
import { MagneticButton } from '@/registry/fluen/magnetic-button'
import { TextReveal } from '@/registry/fluen/text-reveal'
import { TickerRow } from '@/registry/fluen/ticker-row'
import { FocusInput } from '@/registry/fluen/focus-input'

const plural = (count: number, one: string, many: string) => `${count.toLocaleString('en')} ${count === 1 ? one : many}`

// Home page bento. A ruled grid: one hero tile, the rest alternate between component, statement and stat
// so no two neighbours are the same kind. Each tile renders the real component. Tiles only appear for
// components that are published. Motion: only what the components do themselves (hover, focus, scroll
// inside the hero, one text reveal on scroll-in). Nothing loops on its own.

function Tile({ className, slug, lead, rest, children }: { className: string; slug?: string; lead: string; rest: string; children: ReactNode }) {
  return (
    <article className={`bento-tile ${className}`}>
      <div className="bento-picture">{children}</div>
      <p className="bento-copy">
        {slug ? <Link href={`/components/${slug}`}>{lead}</Link> : <b>{lead}</b>} <span>{rest}</span>
      </p>
    </article>
  )
}

export function HomeBento({ components }: { components: CatalogEntry[] }) {
  const has = (slug: string) => components.some((entry) => entry.slug === slug)
  const withoutDeps = components.filter((entry) => entry.dependencies.length === 0).length
  const BlurDemo = demos['blur-navigation']
  if (!components.length) return null

  return (
    <div className="bento">
      {has('blur-navigation') && BlurDemo && (
        <Tile className="bento-hero" slug="blur-navigation" lead="Blur navigation." rest="Hides while you scroll down. Scroll the box to try it.">
          <BlurDemo variant="card" />
        </Tile>
      )}

      <article className="bento-tile bento-stat">
        <div className="bento-picture">
          <span className="bento-stat-lead">Dependencies besides React</span>
          <span className="bento-stat-number">{withoutDeps === components.length ? '0' : `${components.length - withoutDeps}`}</span>
        </div>
        <p className="bento-copy"><span>{withoutDeps === components.length ? `In all ${plural(components.length, 'component', 'components')}.` : `${plural(components.length - withoutDeps, 'component needs', 'components need')} more than React.`}</span></p>
      </article>

      {has('magnetic-button') && (
        <Tile className="bento-component" slug="magnetic-button" lead="Magnetic button." rest="Pulls toward the cursor within 80px.">
          <MagneticButton>Move closer</MagneticButton>
        </Tile>
      )}

      {has('text-reveal') && (
        <Tile className="bento-statement" slug="text-reveal" lead="Text reveal." rest="Each word rises once, as it scrolls in.">
          <TextReveal as="p" className="bento-statement-text" text="Every component honours reduced motion." />
        </Tile>
      )}

      {has('focus-input') && (
        <Tile className="bento-component" slug="focus-input" lead="Focus input." rest="The underline grows from where you click.">
          <FocusInput label="Email" type="email" name="bento-email" autoComplete="off" placeholder="you@example.com" />
        </Tile>
      )}

      {has('ticker-row') && (
        <Tile className="bento-wide" slug="ticker-row" lead="Ticker row." rest="Moves only while you hover. This one lists the registry, one JSON file per component.">
          <TickerRow play="hover" label="Registry files" items={components.map((entry) => <code className="bento-path">/api/registry/{entry.slug}.json</code>)} />
        </Tile>
      )}
    </div>
  )
}
