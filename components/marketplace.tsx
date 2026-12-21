'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Copy, Menu, Search, X } from 'lucide-react'
import type { CatalogEntry } from '@/lib/catalog'
import { installCommand } from '@/lib/site'
import { FluenLogo } from './fluen-mark'
import { PushButton } from './push-button'
import { ItemPreview } from './item-preview'
import { HomeBento } from './home-bento'
import { HomeScenes, type RegistryExcerpt } from './scenes/home-scenes'
import { CopyButton } from './copy-button'
import { useDevFixture, DevDataToggle } from './dev-fixtures'

type Entry = CatalogEntry
type GalleryType = 'component' | 'skill'

const OPEN_SEARCH_EVENT = 'fluen:open-search'
const PAGE_SIZE = 24
const docsLinks = [
  { title: 'Getting started', href: '/docs#getting-started' },
  { title: 'Installation', href: '/docs#installation' },
  { title: 'Theming', href: '/docs#theming' },
  { title: 'Registry API', href: '/docs#registry-api' },
  { title: 'Licensing', href: '/docs#licensing' },
]

const plural = (count: number, one: string, many: string) => `${count.toLocaleString('en')} ${count === 1 ? one : many}`
const hrefFor = (entry: Entry) => (entry.type === 'component' ? `/components/${entry.slug}` : `/skills#${entry.slug}`)

export function MarketplaceHeader({ entries }: { entries: Entry[] }) {
  const router = useRouter()
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  const searchable = useMemo(() => [
    ...entries.map((entry) => ({ title: entry.title, subtitle: `${entry.type} · ${entry.category}`, href: hrefFor(entry) })),
    ...docsLinks.map((item) => ({ title: item.title, subtitle: 'Documentation', href: item.href })),
  ], [entries])
  const matches = searchable.filter((item) => `${item.title} ${item.subtitle}`.toLowerCase().includes(query.trim().toLowerCase()))
  const results = matches.slice(0, 8)

  const show = useCallback(() => { setOpen(true); setQuery(''); setActive(0) }, [])
  const close = useCallback(() => { setOpen(false); triggerRef.current?.focus() }, [])
  const go = (href: string) => { setOpen(false); router.push(href) }

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); show() }
      if (event.key === 'Escape') { setMenu(false); if (open) close() }
    }
    window.addEventListener('keydown', onKey)
    window.addEventListener(OPEN_SEARCH_EVENT, show)
    return () => { window.removeEventListener('keydown', onKey); window.removeEventListener(OPEN_SEARCH_EVENT, show) }
  }, [show, close, open])
  useEffect(() => { if (open) inputRef.current?.focus() }, [open])
  useEffect(() => { if (open) document.getElementById(`command-option-${active}`)?.scrollIntoView({ block: 'nearest' }) }, [active, open])

  const onInputKey = (event: React.KeyboardEvent<HTMLInputElement>) => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault()
      if (!results.length) return
      const step = event.key === 'ArrowDown' ? 1 : -1
      setActive((index) => (index + step + results.length) % results.length)
    } else if (event.key === 'Enter' && results[active]) {
      event.preventDefault()
      go(results[active].href)
    } else if (event.key === 'Tab') {
      event.preventDefault() // the input is the only tab stop inside the dialog
    }
  }

  return <>
    <header className="market-header">
      <FluenLogo />
      <nav className={`market-navigation${menu ? ' is-open' : ''}`} id="market-navigation" aria-label="Main navigation">
        <Link href="/components" onClick={() => setMenu(false)}>Components</Link>
        <Link href="/skills" onClick={() => setMenu(false)}>Skills</Link>
        <Link href="/docs" onClick={() => setMenu(false)}>Docs</Link>
        <Link href="/pricing" onClick={() => setMenu(false)}>Pricing</Link>
        <Link className="mobile-only-account" href="/account" onClick={() => setMenu(false)}>Account</Link>
      </nav>
      <div className="market-header-actions">
        <button ref={triggerRef} className="market-search-trigger" aria-label="Search (Command or Control K)" onClick={show}><Search size={15} /><span>Search</span><kbd>⌘K</kbd></button>
        <Link className="market-account-link" href="/account">Account</Link>
        <button className="market-menu-toggle" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="market-navigation" onClick={() => setMenu(!menu)}>{menu ? <X size={16} /> : <Menu size={16} />}</button>
      </div>
    </header>
    {open && <div className="command-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) close() }}>
      <section className="command-dialog" role="dialog" aria-modal="true" aria-label="Search">
        <label className="command-input">
          <Search size={17} />
          <input ref={inputRef} role="combobox" aria-expanded="true" aria-controls="command-results" aria-autocomplete="list" aria-activedescendant={results.length ? `command-option-${active}` : undefined} aria-label="Search components, skills and docs" value={query} onChange={(event) => { setQuery(event.target.value); setActive(0) }} onKeyDown={onInputKey} placeholder="Search components, skills, docs" />
          <kbd>ESC</kbd>
        </label>
        <div className="command-results" id="command-results" role="listbox" aria-label="Search results">
          {results.length
            ? results.map((item, index) => <Link role="option" id={`command-option-${index}`} tabIndex={-1} aria-selected={index === active} className={index === active ? 'is-active' : ''} key={`${item.href}-${item.title}`} href={item.href} onMouseMove={() => setActive(index)} onClick={() => setOpen(false)}><span>{item.title}</span><small>{item.subtitle}</small><ArrowUpRight size={14} /></Link>)
            : <p>No results for “{query}”.</p>}
        </div>
        {matches.length > results.length && <p className="command-more">Showing {results.length} of {matches.length}. Type more to narrow the list.</p>}
        <footer><span><kbd>↑</kbd><kbd>↓</kbd> move</span><span><kbd>Enter</kbd> open</span><span><kbd>Esc</kbd> close</span></footer>
      </section>
    </div>}
  </>
}

function Card({ entry }: { entry: Entry }) {
  const href = hrefFor(entry)
  const copy = entry.type === 'component'
    ? (entry.free ? { value: installCommand(entry.slug), label: `Copy install command for ${entry.title}`, text: 'Copy install' } : null)
    : (entry.free && entry.skillContent ? { value: entry.skillContent, label: `Copy SKILL.md for ${entry.title}`, text: 'Copy SKILL.md' } : null)
  return <article id={entry.slug} className="product-card">
    <div className="product-card-preview"><ItemPreview entry={entry} /></div>
    <div className="product-card-meta">
      <div className="product-card-text"><Link href={href} className="product-card-title">{entry.title}<ArrowUpRight size={13} /></Link><p>{entry.description}</p></div>
      <span className={`product-badge ${entry.free ? 'is-free' : 'is-pro'}`}>{entry.free ? 'FREE' : 'PRO'}</span>
    </div>
    <div className="product-card-bottom">
      <span>{entry.category} <i>·</i> {entry.framework}</span>
      {copy ? <CopyButton value={copy.value} label={copy.label}>{copy.text}</CopyButton> : <span>Pro is not available yet</span>}
    </div>
  </article>
}

function SectionHeading({ eyebrow, title, href, link = 'View all', titleId }: { eyebrow: string; title: string; href?: string; link?: string; titleId?: string }) {
  return <div className="market-section-heading"><div><span>{eyebrow}</span><h2 id={titleId}>{title}</h2></div>{href && <Link href={href}>{link}<ArrowRight size={15} /></Link>}</div>
}

function CatalogGrid({ entries, empty }: { entries: Entry[]; empty: React.ReactNode }) {
  if (!entries.length) return <div className="market-empty">{empty}</div>
  return <div className="product-grid">{entries.map((entry) => <Card key={entry.slug} entry={entry} />)}</div>
}

function HomeView({ entries, registry }: { entries: Entry[]; registry: RegistryExcerpt }) {
  const { data, mode } = useDevFixture(entries)
  const components = data.filter((entry) => entry.type === 'component')
  const skills = data.filter((entry) => entry.type === 'skill')
  return <main className="market-main market-home">
    <DevDataToggle mode={mode} />
    <section className="market-hero is-single">
      <div className="market-hero-copy">
        <span className="market-overline"><i /> FLUEN / REACT</span>
        <h1>React components<br />with <em>motion.</em></h1>
        <p>{plural(components.length, 'component', 'components')} and {plural(skills.length, 'agent skill', 'agent skills')}. Each component page lists its dependencies and license. Free components install with <code>npx shadcn add</code>.</p>
        <div className="market-hero-actions"><PushButton href="/components" icon={<ArrowRight size={15} />}>Browse components</PushButton><PushButton href="/docs" variant="secondary" icon={<ArrowUpRight size={15} />}>Read the docs</PushButton></div>
      </div>
    </section>
    {components.length > 0 && <section className="market-section is-showcase" aria-labelledby="showcase-title"><SectionHeading eyebrow="HOW IT WORKS" title="From the registry to your app" titleId="showcase-title" /><HomeScenes components={components} skills={skills} registry={registry} /></section>}
    <section className="market-section"><SectionHeading eyebrow={plural(components.length, 'component', 'components').toUpperCase()} title="Components" href={components.length ? "/components" : undefined} link="View all components" />{components.length ? <HomeBento components={components} /> : <p className="market-empty">No components are published yet.</p>}</section>
    <section className="market-section"><SectionHeading eyebrow={`${skills.length} PUBLISHED`} title="Agent skills" href="/skills" /><CatalogGrid entries={skills.slice(0, 4)} empty="No skills are published yet." /></section>
    <Footer />
  </main>
}

function GalleryView({ entries, type }: { entries: Entry[]; type: GalleryType }) {
  const [category, setCategory] = useState('All')
  const [plan, setPlan] = useState('All')
  const [framework, setFramework] = useState('All')
  const [query, setQuery] = useState('')
  const [limit, setLimit] = useState(PAGE_SIZE)
  const products = entries.filter((entry) => entry.type === type)
  const categories = Array.from(new Set(products.map((entry) => entry.category))).sort()
  const frameworks = Array.from(new Set(products.map((entry) => entry.framework))).sort()
  const visible = products.filter((entry) => (category === 'All' || entry.category === category) && (plan === 'All' || (plan === 'Free' ? entry.free : !entry.free)) && (framework === 'All' || entry.framework === framework) && `${entry.title} ${entry.description} ${entry.tags.join(' ')}`.toLowerCase().includes(query.trim().toLowerCase()))
  const filtered = category !== 'All' || plan !== 'All' || framework !== 'All' || query !== ''
  const reset = () => { setCategory('All'); setPlan('All'); setFramework('All'); setQuery(''); setLimit(PAGE_SIZE) }
  const pick = (setter: (value: string) => void) => (value: string) => { setter(value); setLimit(PAGE_SIZE) }
  const title = type === 'component' ? 'Components' : 'Skills'
  return <main className="market-main market-gallery-page">
    <div className="gallery-page-heading">
      <div><span className="market-overline"><i /> FLUEN / {title.toUpperCase()}</span><h1>{title}</h1><p>{type === 'component' ? 'Each component has a live preview, a dependency list and a license. Free ones install with the shadcn CLI.' : 'Each skill is one SKILL.md file that tells a coding agent how to do one task. Copy a free skill into your agent\'s skills folder.'}</p></div>
      <button className="gallery-shortcut" onClick={() => window.dispatchEvent(new Event(OPEN_SEARCH_EVENT))}><Search size={14} /> Search everything <kbd>⌘K</kbd></button>
    </div>
    <div className="gallery-layout">
      <aside className="gallery-sidebar">
        <div className="sidebar-block"><span className="sidebar-label">CATEGORIES</span>
          <button className={category === 'All' ? 'sidebar-filter active' : 'sidebar-filter'} aria-pressed={category === 'All'} onClick={() => pick(setCategory)('All')}><span>All {title.toLowerCase()}</span><small>{products.length}</small></button>
          {categories.map((name) => <button key={name} className={category === name ? 'sidebar-filter active' : 'sidebar-filter'} aria-pressed={category === name} onClick={() => pick(setCategory)(category === name ? 'All' : name)}><span>{name}</span><small>{products.filter((entry) => entry.category === name).length}</small></button>)}
        </div>
        <div className="sidebar-block"><span className="sidebar-label">ACCESS</span>
          {['All', 'Free', 'Pro'].map((item) => <button key={item} className={plan === item ? 'sidebar-filter active' : 'sidebar-filter'} aria-pressed={plan === item} onClick={() => pick(setPlan)(item)}><span>{item}</span><small>{item === 'All' ? products.length : products.filter((entry) => entry.free === (item === 'Free')).length}</small></button>)}
        </div>
        {frameworks.length > 1 && <div className="sidebar-block"><label className="sidebar-label" htmlFor="framework-filter">FRAMEWORK</label><select id="framework-filter" className="sidebar-select" value={framework} onChange={(event) => pick(setFramework)(event.target.value)}><option value="All">All frameworks</option>{frameworks.map((item) => <option key={item}>{item}</option>)}</select></div>}
      </aside>
      <section className="gallery-results">
        <div className="gallery-searchbar"><Search size={16} /><label className="sr-only" htmlFor="gallery-search">Search {title.toLowerCase()}</label><input id="gallery-search" value={query} onChange={(event) => pick(setQuery)(event.target.value)} placeholder={`Filter ${title.toLowerCase()}`} /><span aria-live="polite">{plural(visible.length, 'item', 'items')}</span></div>
        <CatalogGrid entries={visible.slice(0, limit)} empty={filtered ? <><p>Nothing matches these filters.</p><button type="button" className="market-secondary-button" onClick={reset}>Clear filters</button></> : <p>No {title.toLowerCase()} are published yet.</p>} />
        {visible.length > limit && <div className="gallery-more"><button type="button" className="market-secondary-button" onClick={() => setLimit(limit + PAGE_SIZE)}>Show {Math.min(PAGE_SIZE, visible.length - limit)} more</button><span>{limit} of {visible.length}</span></div>}
      </section>
    </div>
    <Footer />
  </main>
}

export function Footer() {
  return <footer className="market-footer"><FluenLogo size={22} /><span>React components and agent skills.</span><nav aria-label="Footer navigation"><Link href="/docs">Docs</Link><Link href="/pricing">Pricing</Link><Link href="/account">Account</Link><Link href="/api/registry">Registry API</Link></nav><small>© Fluen</small></footer>
}

export function Marketplace({ entries, initialType = 'All', registry = { homepage: '', items: [] } }: { entries: Entry[]; initialType?: 'All' | 'Components' | 'Skills'; registry?: RegistryExcerpt }) {
  return <div className="market-shell"><MarketplaceHeader entries={entries} />{initialType === 'All' ? <HomeView entries={entries} registry={registry} /> : <GalleryView entries={entries} type={initialType === 'Components' ? 'component' : 'skill'} />}</div>
}
