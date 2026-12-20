'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowUpRight, Check, Copy, LockKeyhole, Monitor, Smartphone } from 'lucide-react'
import type { CatalogEntry } from '@/lib/catalog'
import { installCommand } from '@/lib/site'
import { MarketplaceHeader, Footer } from '@/components/marketplace'
import { ItemPreview } from '@/components/item-preview'

const formatDate = (date?: string) => (date ? new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' }) : 'Not recorded')

export function ItemDetail({ entry, code, catalog }: { entry: CatalogEntry; code: string | null; catalog: CatalogEntry[] }) {
  const [tab, setTab] = useState<'Preview' | 'Code'>('Preview')
  const [installTab, setInstallTab] = useState<'shadcn' | 'Manual'>('shadcn')
  const [mobile, setMobile] = useState(false)
  const [copied, setCopied] = useState(false)
  const installable = entry.free && Boolean(code)
  // Previous and next follow the order of the components gallery.
  const ordered = catalog.filter((item) => item.type === 'component')
  const index = ordered.findIndex((item) => item.slug === entry.slug)
  const previous = index > 0 ? ordered[index - 1] : null
  const next = index >= 0 && index < ordered.length - 1 ? ordered[index + 1] : null
  const command = installTab === 'shadcn' ? installCommand(entry.slug) : (code ?? '')
  const copy = async (value: string) => {
    try { await navigator.clipboard.writeText(value); setCopied(true); window.setTimeout(() => setCopied(false), 1500) } catch { setCopied(false) }
  }
  return <main className="item-shell"><MarketplaceHeader entries={catalog} />
    <Link href="/components" className="item-back"><span aria-hidden="true">←</span> All components</Link>
    <div className="item-title-row"><div><span className="market-overline"><i /> {entry.category.toUpperCase()}</span><h1>{entry.title}</h1><p>{entry.description}</p></div><span className={`product-badge ${entry.free ? 'is-free' : 'is-pro'}`}>{entry.free ? 'FREE' : 'PRO'}</span></div>
    <section className="item-workspace">
      <div className="item-toolbar">
        <div className="item-tabs" role="tablist" aria-label="Component content">{(['Preview', 'Code'] as const).map((name) => <button key={name} role="tab" aria-selected={tab === name} className={tab === name ? 'selected' : ''} onClick={() => setTab(name)}>{name}</button>)}</div>
        {tab === 'Preview' && <div className="preview-controls"><button aria-pressed={mobile} onClick={() => setMobile(!mobile)}>{mobile ? <Smartphone size={15} /> : <Monitor size={15} />}<span>{mobile ? '375px' : 'Full width'}</span></button></div>}
      </div>
      {tab === 'Preview' && <div className={"item-preview-stage"}><div className={`item-preview-frame${mobile ? ' is-mobile' : ''}`}><ItemPreview entry={entry} variant="page" /></div></div>}
      {tab === 'Code' && <div className="item-code-panel">{installable ? <pre><code>{code}</code></pre> : <div className="item-unavailable"><LockKeyhole size={20} /><h2>Source is not available</h2><p>This item is part of Pro. Pro is not available yet.</p><Link href="/pricing" className="market-secondary-button">Pricing <ArrowUpRight size={14} /></Link></div>}</div>}
    </section>
    {installable && <section className="install-panel"><div><span className="market-overline"><i /> INSTALL</span><h2>Add it with the shadcn CLI</h2></div><div className="install-command"><div className="install-tabs" role="tablist" aria-label="Install method">{(['shadcn', 'Manual'] as const).map((name) => <button key={name} className={installTab === name ? 'selected' : ''} role="tab" aria-selected={installTab === name} onClick={() => setInstallTab(name)}>{name}</button>)}</div><div className="install-command-code"><code>{command}</code><button aria-label={installTab === 'shadcn' ? 'Copy install command' : 'Copy source code'} onClick={() => copy(command)}>{copied ? <Check size={15} /> : <Copy size={15} />}<span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span></button></div></div></section>}
    <dl className="item-meta-grid"><div><dt className="item-meta-label">DEPENDENCIES</dt><dd>{entry.dependencies.length ? entry.dependencies.join(', ') : 'React 19 only'}</dd></div><div><dt className="item-meta-label">LICENSE</dt><dd>{entry.license}{installable ? ', license file installed with the component' : ''}</dd></div><div><dt className="item-meta-label">LAST UPDATED</dt><dd>{entry.date ? <time dateTime={entry.date}>{formatDate(entry.date)}</time> : 'Not recorded'}</dd></div></dl>
    {(previous || next) && <nav className="item-pager" aria-label="More components">
      {previous ? <Link href={`/components/${previous.slug}`} rel="prev"><span>Previous</span><b><span aria-hidden="true">← </span>{previous.title}</b></Link> : <span />}
      {next ? <Link href={`/components/${next.slug}`} rel="next" className="item-pager-next"><span>Next</span><b>{next.title}<span aria-hidden="true"> →</span></b></Link> : <span />}
    </nav>}
    <Footer />
  </main>
}
