'use client'

import type { CatalogEntry } from '@/lib/catalog'
import { SITE_URL } from '@/lib/site'
import { BlurNavScene } from './blur-nav-scene'
import { SkillScene } from './skill-scene'
import { MagneticScene } from './magnetic-scene'
import { TextRevealScene } from './text-reveal-scene'
import { InstallScene } from './install-scene'
import { FocusInputScene } from './focus-input-scene'
import { TickerScene } from './ticker-scene'
import { LicenseScene } from './license-scene'
import { TemplatesScene } from './templates-scene'
import { RegistryScene, type RegistryExcerpt } from './registry-scene'
import './scenes.css'

export type { RegistryExcerpt }

// "How it works" bento: ten tiles, each one scene of one real Fluen behaviour.
// Tile order is the grid's auto-placement order on a 12-column grid (see scenes.css):
// hero 6x2, skill 3x2, magnetic, reveal | install 6, focus, ticker | license, templates, registry 6.
// A tile whose subject is not published is left out and the rest close up.

export function HomeScenes({ components, skills, registry }: { components: CatalogEntry[]; skills: CatalogEntry[]; registry: RegistryExcerpt }) {
  const has = (slug: string) => components.some((c) => c.slug === slug)
  const installable = registry.items.some((item) => item.name === 'magnetic-button')
  const skill = skills.find((s) => s.slug === 'interface-critic' && s.skillContent) ?? skills.find((s) => s.skillContent)
  const host = SITE_URL.replace(/^https?:\/\//, '')
  return (
    <div className="sc-grid">
      {has('blur-navigation') && <BlurNavScene host={host} />}
      {skill && <SkillScene entry={skill} />}
      {has('magnetic-button') && <MagneticScene />}
      {has('text-reveal') && <TextRevealScene />}
      {installable && <InstallScene />}
      {has('focus-input') && <FocusInputScene />}
      {has('ticker-row') && <TickerScene names={components.map((c) => c.title)} />}
      {installable && <LicenseScene />}
      <TemplatesScene />
      {registry.items.length > 0 && <RegistryScene registry={registry} />}
    </div>
  )
}
