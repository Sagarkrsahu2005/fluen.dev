import type { Metadata } from 'next'
import { Footer, MarketplaceHeader } from '@/components/marketplace'
import { getPublishedCatalog } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Templates', description: 'Templates are coming soon.' }

export default async function TemplatesPage() {
  return <div className="market-shell"><MarketplaceHeader entries={await getPublishedCatalog()} />
    <main className="market-main coming-soon"><span className="market-overline"><i /> TEMPLATES</span><h1>Templates</h1><p>Coming soon. No templates are published yet.</p></main>
    <Footer />
  </div>
}
