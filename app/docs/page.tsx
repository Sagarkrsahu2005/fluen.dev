import type { Metadata } from 'next'
import { Content } from 'v0-cms/react'
import { Footer, MarketplaceHeader } from '@/components/marketplace'
import { getPublishedCatalog } from '@/lib/catalog'
import { cms } from '@/lib/cms'

export const metadata: Metadata = { title: 'Documentation', description: 'How to install Fluen components, theme them, and use the registry API.' }

export default async function DocsPage() {
  const entries = (await cms.getEntries('docs')).filter((entry) => entry.data.status === 'published').sort((a, b) => a.data.order - b.data.order)
  const sections = Array.from(new Set(entries.map((entry) => entry.data.section)))
  const catalog = await getPublishedCatalog()
  return <main className="docs-shell"><MarketplaceHeader entries={catalog}/><div className="docs-title"><span className="market-overline"><i/> DOCUMENTATION</span><h1>Documentation</h1><p>How to install components, change their styles, and read the registry API.</p></div><div className="docs-layout"><aside className="docs-sidebar"><span className="sidebar-label">GUIDES & REFERENCE</span>{sections.map((section) => <div className="docs-nav-group" key={section}><span>{section}</span>{entries.filter((entry) => entry.data.section === section).map((entry) => <a key={entry.slug} href={`#${entry.slug}`}>{entry.title}</a>)}</div>)}</aside><div className="docs-article-list">{entries.map((entry) => <article className="docs-article" id={entry.slug} key={entry.slug}><div><span>{entry.data.section.toUpperCase()}</span><h2>{entry.title}</h2><p>{entry.data.description}</p></div><Content markdown={entry.body} className="docs-markdown"/></article>)}</div><aside className="docs-outline"><span className="sidebar-label">ON THIS PAGE</span>{entries.map((entry) => <a key={entry.slug} href={`#${entry.slug}`}>{entry.title}</a>)}</aside></div><Footer /></main>
}
