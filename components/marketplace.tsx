'use client'

import Link from 'next/link'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Command, Menu, Search, X } from 'lucide-react'
import { FluenBento } from './fluen-bento'
import { FluenLogo } from './fluen-mark'

type Entry = {
  slug: string
  title: string
  description: string
  type: 'component' | 'template' | 'skill'
  category: string
  tags: string[]
  framework: string
  dependencies: string[]
  free: boolean
  version: string
  license: string
  source: string
  original: boolean
  preview: string
  installCount: number
  date?: string
  skillContent?: string
}

type View = 'home' | 'components' | 'templates' | 'skills'
const categoryNames = ['Heroes', 'Navbars', 'Buttons', 'Cards', 'Backgrounds', 'Text effects', 'Data', 'Forms']
const docsLinks = [
  { title: 'Getting started', href: '/docs#getting-started' },
  { title: 'Installation', href: '/docs#installation' },
  { title: 'Theming', href: '/docs#theming' },
  { title: 'CLI', href: '/docs#cli' },
  { title: 'Registry API', href: '/docs#registry-api' },
  { title: 'Licensing', href: '/docs#licensing' },
]

const previewMarkup: Record<string, string> = {
  motion: '<div class="orbit-scene"><i></i><i></i><b></b><small>ORBIT / 01</small></div>',
  button: '<div class="button-scene"><button>Move forward <b>↗</b></button><span>PRESS TO EXPLORE</span></div>',
  type: '<div class="type-scene"><small>MAKE ROOM</small><strong>for the<br><em>unexpected.</em></strong><span>Editorial heading / fluid type</span></div>',
  card: '<div class="card-scene"><small>FIELD NOTE — 04</small><strong>Soft<br>geometry</strong><i></i></div>',
  bars: '<div class="bar-scene"><span></span><span></span><span></span><span></span><span></span><span></span><small>LIVE SIGNAL / 06</small></div>',
  cursor: '<div class="cursor-scene"><strong>good things<br>take a little<br><em>movement</em></strong><small>DRAG TO DISCOVER</small></div>',
  stack: '<div class="stack-scene"><small>01 / INTRODUCING</small><strong>Less, but<br><em>in motion.</em></strong><span>AN INTERACTIVE STORY</span></div>',
  skill: '<div class="skill-scene"><small>FLUEN / SKILLS</small><strong>Interface craft,<br>considered.</strong><span>AGENT SKILL · READY TO COPY</span></div>',
  template: '<div class="template-page"><header><b>FOLIO / STUDIO</b><span>WORK&nbsp;&nbsp; ABOUT&nbsp;&nbsp; CONTACT</span></header><section><small>INDEPENDENT DESIGN PRACTICE</small><strong>Ideas into<br><em>interfaces.</em></strong><button>SELECTED WORK ↗</button></section><div class="template-tiles"><i>01 / FIELD NOTES</i><i>02 / OPEN STUDIO</i></div><footer>© FOLIO STUDIO <span>PORTFOLIO TEMPLATE</span></footer></div>',
}

function Preview({ entry, light = false, className = '' }: { entry: Entry; light?: boolean; className?: string }) {
  const content = previewMarkup[entry.preview] || previewMarkup.motion
  const background = light ? '#eeeee8' : '#161714'
  const foreground = light ? '#161714' : '#eeeee8'
  return <iframe title={`${entry.title} live preview`} className={`market-preview ${className}`} sandbox="" srcDoc={`<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:${background};color:${foreground};font-family:Arial,sans-serif;overflow:hidden}small,span{font:9px monospace;letter-spacing:.13em;opacity:.62}.orbit-scene{position:relative;width:230px;height:180px;display:grid;place-items:center}.orbit-scene i{position:absolute;width:190px;height:66px;border:1px solid #c5ee6780;border-radius:50%;transform:rotate(-32deg);animation:spin 17s linear infinite}.orbit-scene i:nth-child(2){width:210px;height:100px;transform:rotate(53deg);border-color:${foreground}38;animation-direction:reverse}.orbit-scene b{width:64px;height:64px;border-radius:47% 53% 56% 44%;background:radial-gradient(circle at 30% 25%,#f3ffd5,#c5ee67 46%,#607b38);animation:morph 4s ease-in-out infinite}.orbit-scene small{position:absolute;bottom:2px}.button-scene{display:grid;gap:16px;justify-items:center}.button-scene button{border:0;background:#c5ee67;color:#161714;padding:14px 18px;font-size:11px}.button-scene button b{margin-left:18px}.button-scene span,.type-scene span,.card-scene small,.bar-scene small,.cursor-scene small,.stack-scene small,.stack-scene span,.skill-scene small,.skill-scene span,.template-scene small,.template-scene span{font:8px monospace;letter-spacing:.12em;opacity:.6}.type-scene,.stack-scene,.skill-scene,.template-scene{display:flex;flex-direction:column;gap:13px}.type-scene>small{color:#c5ee67}.type-scene strong,.stack-scene strong,.skill-scene strong,.template-scene strong{font:42px/.98 Georgia,serif;letter-spacing:-.05em}.type-scene em,.stack-scene em{font-weight:400;color:#c5ee67}.type-scene span{font-size:9px}.card-scene{position:relative;width:165px;height:145px;background:#c5ee67;color:#161714;padding:13px;display:flex;flex-direction:column;justify-content:space-between;overflow:hidden}.card-scene strong{font:28px/.9 Georgia,serif;z-index:1}.card-scene i{position:absolute;width:90px;height:90px;border:1px solid #16171466;border-radius:50%;right:-12px;top:25px;box-shadow:0 0 0 12px #1617140d,0 0 0 25px #1617140d}.bar-scene{height:125px;width:210px;display:flex;align-items:end;gap:9px;position:relative}.bar-scene span{height:40%;flex:1;background:#c5ee67;transform-origin:bottom;animation:bars 1.5s ease-in-out infinite alternate}.bar-scene span:nth-child(2){height:62%;animation-delay:.2s}.bar-scene span:nth-child(3){height:48%;animation-delay:.4s}.bar-scene span:nth-child(4){height:86%;animation-delay:.1s}.bar-scene span:nth-child(5){height:67%;animation-delay:.35s}.bar-scene span:nth-child(6){height:100%;animation-delay:.55s}.bar-scene small{position:absolute;top:-18px;left:0}.cursor-scene{position:relative}.cursor-scene strong{font:35px/.94 Georgia,serif;letter-spacing:-.05em}.cursor-scene em{color:#c5ee67}.cursor-scene small{display:block;margin-top:17px}.skill-scene strong,.template-scene strong{font-size:32px}.skill-scene small:first-child,.template-scene small:first-child{color:#c5ee67}.template-page{width:min(100%,440px);height:100vh;max-height:330px;min-height:210px;padding:15px 18px;display:flex;flex-direction:column;justify-content:space-between;background:${light?'#eeeee8':'#161714'};color:${light?'#161714':'#eeeee8'}}.template-page header,.template-page footer{display:flex;justify-content:space-between;align-items:center;gap:12px;font:7px monospace;letter-spacing:.08em;opacity:.75}.template-page header b{font-size:8px}.template-page header span,.template-page footer span{font:7px monospace}.template-page section{display:flex;align-items:flex-start;flex-direction:column;gap:12px}.template-page section small{color:#85867e;font:7px monospace;letter-spacing:.1em}.template-page section strong{font:clamp(26px,6vw,42px)/.92 Georgia,serif;letter-spacing:-.05em}.template-page section em{color:#c5ee67;font-weight:400}.template-page section button{border:1px solid #85867e;background:transparent;color:inherit;padding:7px 9px;font:7px monospace;letter-spacing:.06em}.template-tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px}.template-tiles i{min-height:34px;padding:8px 7px;background:#c5ee6722;border:1px solid #c5ee6744;color:inherit;font:7px monospace;font-style:normal;letter-spacing:.07em}@keyframes spin{to{rotate:360deg}}@keyframes morph{50%{transform:translateY(-7px) rotate(14deg);border-radius:58% 42% 48% 52%}}@keyframes bars{to{transform:scaleY(.58)}}@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important}}</style></head><body>${content}</body></html>`} />
}

export function MarketplaceHeader({ entries }: { entries: Entry[] }) {
  const [open, setOpen] = useState(false)
  const [menu, setMenu] = useState(false)
  const [query, setQuery] = useState('')
  const inputRef = useRef<HTMLInputElement>(null)
  const searchable = useMemo(() => [
    ...entries.map((entry) => ({ title: entry.title, subtitle: `${entry.type} · ${entry.category}`, href: entry.type === 'component' ? `/components/${entry.slug}` : `/${entry.type === 'template' ? 'templates' : 'skills'}#${entry.slug}` })),
    ...docsLinks.map((item) => ({ title: item.title, subtitle: 'Documentation', href: item.href })),
  ], [entries])
  const results = searchable.filter((item) => `${item.title} ${item.subtitle}`.toLowerCase().includes(query.toLowerCase())).slice(0, 8)
  const show = useCallback(() => { setOpen(true); setQuery('') }, [])
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') { event.preventDefault(); show() }
      if (event.key === 'Escape') setOpen(false)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [show])
  useEffect(() => { if (open) inputRef.current?.focus() }, [open])
  return <>
    <header className="market-header"><FluenLogo /><nav className={`market-navigation${menu ? ' is-open' : ''}`} id="market-navigation" aria-label="Main navigation"><Link href="/components" onClick={() => setMenu(false)}>Components</Link><Link href="/templates" onClick={() => setMenu(false)}>Templates</Link><Link href="/skills" onClick={() => setMenu(false)}>Skills</Link><Link href="/docs" onClick={() => setMenu(false)}>Docs</Link><Link href="/pricing" onClick={() => setMenu(false)}>Pricing</Link><Link className="mobile-only-account" href="/account" onClick={() => setMenu(false)}>Account</Link></nav><div className="market-header-actions"><button className="market-search-trigger" aria-label="Search Fluen (Command or Control K)" onClick={show}><Search size={15}/><span>Search</span><kbd><Command size={10}/> K</kbd></button><Link className="market-account-link" href="/account">Account</Link><Link className="market-pro-button" href="/pricing">Get Pro <ArrowUpRight size={14}/></Link><button className="market-menu-toggle" aria-label={menu ? 'Close navigation' : 'Open navigation'} aria-expanded={menu} aria-controls="market-navigation" onClick={() => setMenu(!menu)}>{menu ? <X size={16}/> : <Menu size={16}/>}</button></div></header>
    {open && <div className="command-overlay" onMouseDown={(event) => { if (event.target === event.currentTarget) setOpen(false) }}><section className="command-dialog" role="dialog" aria-modal="true" aria-label="Search Fluen"><label className="command-input"><Search size={17}/><input ref={inputRef} aria-label="Search components, templates, skills, and docs" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search components, templates, skills, docs…"/><kbd>ESC</kbd></label><div className="command-results" role="listbox" aria-label="Search results">{results.length ? results.map((item) => <Link role="option" key={`${item.href}-${item.title}`} href={item.href} onClick={() => setOpen(false)}><span>{item.title}</span><small>{item.subtitle}</small><ArrowUpRight size={14}/></Link>) : <p>No matching results.</p>}</div><footer><span>Navigate with your keyboard</span><span>FLUEN / SEARCH</span></footer></section></div>}
  </>
}

function Card({ entry, large = false }: { entry: Entry; large?: boolean }) {
  const [copied, setCopied] = useState(false)
  const copyInstall = async () => {
    try { await navigator.clipboard.writeText(entry.type === 'skill' && entry.free && entry.skillContent ? entry.skillContent : `npx fluen add ${entry.slug}`); setCopied(true); window.setTimeout(() => setCopied(false), 1600) } catch { setCopied(false) }
  }
  const href = entry.type === 'component' ? `/components/${entry.slug}` : `/${entry.type === 'template' ? 'templates' : 'skills'}#${entry.slug}`
  return <article id={entry.slug} className={`product-card${large ? ' product-card-featured' : ''}`}><Link href={href} className="product-card-preview" aria-label={`Open ${entry.title}`}><Preview entry={entry}/></Link><div className="product-card-meta"><div><Link href={href} className="product-card-title">{entry.title}<ArrowUpRight size={13}/></Link><p>{entry.description}</p></div><span className={`product-badge ${entry.free ? 'is-free' : 'is-pro'}`}>{entry.free ? 'FREE' : 'PRO'}</span></div><div className="product-card-bottom"><span>{entry.category} <i>·</i> {entry.framework}</span>{entry.installCount >= 10 && <span>{entry.installCount.toLocaleString()} installs</span>}</div><button className="copy-install" onClick={copyInstall} aria-label={entry.type === 'skill' && entry.free ? `Copy SKILL.md for ${entry.title}` : `Copy install command for ${entry.title}`}>{copied ? <Check size={14}/> : <Command size={14}/>} {copied ? 'Copied' : entry.type === 'skill' && entry.free ? 'Copy SKILL.md' : 'Copy install'}</button></article>
}

function SectionHeading({ eyebrow, title, href, link = 'View all' }: { eyebrow: string; title: string; href?: string; link?: string }) {
  return <div className="market-section-heading"><div><span>{eyebrow}</span><h2>{title}</h2></div>{href && <Link href={href}>{link}<ArrowRight size={15}/></Link>}</div>
}

function CatalogGrid({ entries, large = false }: { entries: Entry[]; large?: boolean }) {
  if (!entries.length) return <p className="market-empty">No items found. Try adjusting your filters.</p>
  return <div className={`product-grid${large ? ' product-grid-featured' : ''}`}>{entries.map((entry) => <Card key={entry.slug} entry={entry} large={large}/>)}</div>
}

function HomeView({ entries }: { entries: Entry[] }) {
  const components = entries.filter((entry) => entry.type === 'component')
  const templates = entries.filter((entry) => entry.type === 'template')
  const skills = entries.filter((entry) => entry.type === 'skill')
  const featured = components.slice(0, 8)
  const recent = [...entries].sort((a, b) => (b.date || '').localeCompare(a.date || '')).slice(0, 4)
  return <main className="market-main market-home"><section className="market-hero"><div className="market-hero-copy"><span className="market-overline"><i/> THE FLUEN UI MARKETPLACE</span><h1>Fluent in<br/><em>motion.</em></h1><p>Production-ready components, built to move with your product.</p><div className="market-hero-actions"><Link className="market-primary-button" href="/components">Browse components <ArrowRight size={15}/></Link><Link className="market-secondary-button" href="/pricing">Get Pro <ArrowUpRight size={15}/></Link></div></div><div className="market-hero-preview"><Preview entry={featured[0] || entries[0]}/><span>LIVE / {featured[0]?.title || 'COMPONENT PREVIEW'}</span></div></section>
    <FluenBento />
    <section className="market-section"><SectionHeading eyebrow="01 / THE LIBRARY" title="Featured components" href="/components"/><CatalogGrid entries={featured} large/></section>
    <section className="market-section market-section-compact"><SectionHeading eyebrow="02 / JUST ADDED" title="New this week" href="/components"/><CatalogGrid entries={recent}/></section>
    <section className="market-section market-section-compact"><SectionHeading eyebrow="03 / OPEN SOURCE" title="Free to start" href="/components" link="Browse free"/><CatalogGrid entries={components.filter((entry) => entry.free).slice(0, 4)}/></section>
    <section className="market-split-sections"><div><SectionHeading eyebrow="04 / FULL EXPERIENCES" title="Templates" href="/templates"/><CatalogGrid entries={templates.slice(0, 2)}/></div><div><SectionHeading eyebrow="05 / FOR YOUR AGENTS" title="Skills" href="/skills"/><CatalogGrid entries={skills.slice(0, 2)}/></div></section>
    <PricingTeaser/><Footer/>
  </main>
}

function categoryFor(entry: Entry) {
  const text = `${entry.category} ${entry.title} ${entry.tags.join(' ')}`.toLowerCase()
  if (text.includes('hero')) return 'Heroes'
  if (text.includes('nav')) return 'Navbars'
  if (text.includes('button')) return 'Buttons'
  if (text.includes('card')) return 'Cards'
  if (text.includes('data') || text.includes('signal')) return 'Data'
  if (text.includes('form') || text.includes('input')) return 'Forms'
  if (text.includes('type') || text.includes('text') || text.includes('editorial')) return 'Text effects'
  return 'Backgrounds'
}

function GalleryView({ entries, type }: { entries: Entry[]; type: 'component' | 'template' | 'skill' }) {
  const [category, setCategory] = useState('All')
  const [plan, setPlan] = useState('All')
  const [framework, setFramework] = useState('All')
  const [query, setQuery] = useState('')
  const products = entries.filter((entry) => entry.type === type)
  const frameworks = Array.from(new Set(products.map((entry) => entry.framework))).sort()
  const visible = products.filter((entry) => (category === 'All' || categoryFor(entry) === category) && (plan === 'All' || (plan === 'Free' ? entry.free : !entry.free)) && (framework === 'All' || entry.framework === framework) && `${entry.title} ${entry.description} ${entry.tags.join(' ')}`.toLowerCase().includes(query.toLowerCase()))
  const title = type === 'component' ? 'Components' : type === 'template' ? 'Templates' : 'Skills'
  return <main className="market-main market-gallery-page"><div className="gallery-page-heading"><div><span className="market-overline"><i/> FLUEN / {title.toUpperCase()}</span><h1>{title}<em>.</em></h1><p>{type === 'component' ? 'Browse, preview, and install the building blocks.' : type === 'template' ? 'Complete starting points for your next launch.' : 'Reusable guidance for your coding agents.'}</p></div><button className="gallery-shortcut" onClick={() => window.dispatchEvent(new KeyboardEvent('keydown', { key: 'k', metaKey: true }))}><Search size={14}/> Search <kbd>⌘ K</kbd></button></div>
    <div className="gallery-layout"><aside className="gallery-sidebar"><div className="sidebar-block"><span className="sidebar-label">CATEGORIES</span><button className={category === 'All' ? 'sidebar-filter active' : 'sidebar-filter'} onClick={() => setCategory('All')}><span>All {title.toLowerCase()}</span><small>{products.length}</small></button>{type === 'component' && categoryNames.map((name) => <button key={name} className={category === name ? 'sidebar-filter active' : 'sidebar-filter'} onClick={() => setCategory(category === name ? 'All' : name)}><span>{name}</span><small>{products.filter((entry) => categoryFor(entry) === name).length}</small></button>)}</div><div className="sidebar-block"><span className="sidebar-label">ACCESS</span>{['All', 'Free', 'Pro'].map((item) => <button key={item} className={plan === item ? 'sidebar-filter active' : 'sidebar-filter'} onClick={() => setPlan(item)}><span>{item}</span><small>{item === 'All' ? products.length : products.filter((entry) => entry.free === (item === 'Free')).length}</small></button>)}</div><div className="sidebar-block"><label className="sidebar-label" htmlFor="framework-filter">FRAMEWORK</label><select id="framework-filter" className="sidebar-select" value={framework} onChange={(event) => setFramework(event.target.value)}><option value="All">All frameworks</option>{frameworks.map((item) => <option key={item}>{item}</option>)}</select></div></aside>
      <section className="gallery-results"><div className="gallery-searchbar"><Search size={16}/><label className="sr-only" htmlFor="gallery-search">Search {title.toLowerCase()}</label><input id="gallery-search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder={`Search ${title.toLowerCase()}…`}/><kbd>⌘ K</kbd><span>{visible.length} items</span></div><CatalogGrid entries={visible}/></section></div><Footer/></main>
}

function PricingTeaser() {
  return <section className="market-pricing-teaser"><div><span className="market-overline"><i/> MORE ROOM TO BUILD</span><h2>Start free.<br/><em>Go further.</em></h2><p>Keep the core open. Upgrade when the work calls for more.</p></div><div className="teaser-price"><span>FLUEN PRO</span><strong>₹499<small> / month</small></strong><p>Pro components, full templates, and private installs.</p><Link href="/pricing" className="market-primary-button">Compare plans <ArrowRight size={15}/></Link></div></section>
}

function Footer() {
  return <footer className="market-footer"><FluenLogo size={22} /><span>Tools for thoughtful interfaces.</span><nav aria-label="Footer navigation"><Link href="/docs">Docs</Link><Link href="/pricing">Pricing</Link><Link href="/account">Account</Link><Link href="/api/registry">Registry API</Link></nav><small>© Fluen</small></footer>
}

export function Marketplace({ entries, initialType = 'All' }: { entries: Entry[]; initialType?: 'All' | 'Components' | 'Templates' | 'Skills' }) {
  const view: View = initialType === 'Components' ? 'components' : initialType === 'Templates' ? 'templates' : initialType === 'Skills' ? 'skills' : 'home'
  return <div className="market-shell"><MarketplaceHeader entries={entries}/>{view === 'home' ? <HomeView entries={entries}/> : <GalleryView entries={entries} type={view === 'components' ? 'component' : view === 'templates' ? 'template' : 'skill'}/>}</div>
}
