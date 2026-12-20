'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Copy, LockKeyhole, Monitor, Moon, Smartphone, Sun } from 'lucide-react'
import type { CatalogEntry } from '@/lib/catalog'
import { installCommand } from '@/lib/site'
import { MarketplaceHeader, Footer } from '@/components/marketplace'
import { ItemPreview } from '@/components/item-preview'

const pascal = (title: string) => title.replace(/[^a-zA-Z0-9]+/g, ' ').replace(/(?:^|\s)(\w)/g, (_, letter: string) => letter.toUpperCase()).replace(/\s+/g, '')

export function ItemDetail({ entry, code, related, catalog }: { entry: CatalogEntry; code: string | null; related: CatalogEntry[]; catalog: CatalogEntry[] }) {
  const [tab, setTab] = useState<'Preview' | 'Code' | 'Props' | 'Usage'>('Preview')
  const [installTab, setInstallTab] = useState<'shadcn' | 'Manual'>('shadcn')
  const [light, setLight] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [copied, setCopied] = useState(false)
  const installable = entry.free && Boolean(code)
  const command = installTab === 'shadcn' ? installCommand(entry.slug) : (code ?? '')
  const copy = async (value: string) => {
    try { await navigator.clipboard.writeText(value); setCopied(true); window.setTimeout(() => setCopied(false), 1500) } catch { setCopied(false) }
  }
  return <main className="item-shell"><MarketplaceHeader entries={catalog} />
    <nav className="item-breadcrumb" aria-label="Breadcrumb"><Link href="/components">COMPONENTS</Link><span aria-hidden="true">/</span><span>{entry.category.toUpperCase()}</span><span aria-hidden="true">/</span><span className="item-breadcrumb-current" aria-current="page">{entry.title.toUpperCase()}</span></nav>
    <div className="item-title-row"><div><span className="market-overline"><i /> {entry.category.toUpperCase()} · {entry.framework.toUpperCase()}</span><h1>{entry.title}</h1><p>{entry.description}</p></div><span className={`product-badge ${entry.free ? 'is-free' : 'is-pro'}`}>{entry.free ? 'FREE' : 'PRO'}</span></div>
    <section className="item-workspace">
      <div className="item-toolbar">
        <div className="item-tabs" role="tablist" aria-label="Component content">{(['Preview', 'Code', 'Props', 'Usage'] as const).map((name) => <button key={name} role="tab" aria-selected={tab === name} className={tab === name ? 'selected' : ''} onClick={() => setTab(name)}>{name}</button>)}</div>
        {tab === 'Preview' && <div className="preview-controls"><button aria-pressed={light} onClick={() => setLight(!light)}>{light ? <Sun size={15} /> : <Moon size={15} />}<span>{light ? 'Light' : 'Dark'}</span></button><button aria-pressed={mobile} onClick={() => setMobile(!mobile)}>{mobile ? <Smartphone size={15} /> : <Monitor size={15} />}<span>{mobile ? '375px' : 'Full width'}</span></button></div>}
      </div>
      {tab === 'Preview' && <div className={`item-preview-stage${light ? ' is-light' : ''}`}><div className={`item-preview-frame${mobile ? ' is-mobile' : ''}`}><ItemPreview entry={entry} /></div></div>}
      {tab === 'Code' && <div className="item-code-panel">{installable ? <pre><code>{code}</code></pre> : <div className="item-unavailable"><LockKeyhole size={20} /><h2>Source is not available</h2><p>This item is part of Pro. Pro is not available yet.</p><Link href="/pricing" className="market-secondary-button">Pricing <ArrowUpRight size={14} /></Link></div>}</div>}
      {tab === 'Props' && <div className="item-info-panel"><h2>Component details</h2><dl>{[['Framework', entry.framework], ['Category', entry.category], ['Version', entry.version], ['License', entry.license], ['Dependencies', entry.dependencies.length ? entry.dependencies.join(', ') : 'None']].map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl></div>}
      {tab === 'Usage' && <div className="item-info-panel"><h2>Usage</h2><p>Install the component with the shadcn CLI, then import it.</p><pre><code>{`import { ${pascal(entry.title)} } from '@/components/fluen/${entry.slug}'`}</code></pre></div>}
    </section>
    {installable && <section className="install-panel"><div><span className="market-overline"><i /> INSTALL</span><h2>Add it with the shadcn CLI</h2></div><div className="install-command"><div className="install-tabs" role="tablist" aria-label="Install method">{(['shadcn', 'Manual'] as const).map((name) => <button key={name} className={installTab === name ? 'selected' : ''} role="tab" aria-selected={installTab === name} onClick={() => setInstallTab(name)}>{name}</button>)}</div><div className="install-command-code"><code>{command}</code><button aria-label={installTab === 'shadcn' ? 'Copy install command' : 'Copy source code'} onClick={() => copy(command)}>{copied ? <Check size={15} /> : <Copy size={15} />}<span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span></button></div></div></section>}
    <div className="item-meta-grid"><section><span className="item-meta-label">DEPENDENCIES</span><p>{entry.dependencies.length ? entry.dependencies.join(', ') : 'None besides React.'}</p></section><section><span className="item-meta-label">LICENSE / VERSION</span><p>{entry.license} <i>·</i> v{entry.version}</p></section><section><span className="item-meta-label">SOURCE</span><p>{entry.source}</p></section></div>
    {related.length > 0 && <section className="related-items"><div className="market-section-heading"><div><span>SAME CATEGORY OR TAG</span><h2>Related components</h2></div><Link href="/components">Browse all <ArrowRight size={15} /></Link></div><div className="related-grid">{related.map((item) => <Link href={`/components/${item.slug}`} key={item.slug}><span>{item.title}</span><span className={`product-badge ${item.free ? 'is-free' : 'is-pro'}`}>{item.free ? 'FREE' : 'PRO'}</span><ArrowUpRight size={14} /></Link>)}</div></section>}
    <Footer />
  </main>
}
