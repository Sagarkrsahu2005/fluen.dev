import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check } from 'lucide-react'
import { Footer, MarketplaceHeader } from '@/components/marketplace'
import { WaitlistForm } from '@/components/waitlist-form'
import { getPublishedCatalog } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Pricing', description: 'Free components are available now. Pro is not available yet.' }

export default async function PricingPage() {
  const catalog = await getPublishedCatalog()
  return <main className="pricing-page"><MarketplaceHeader entries={catalog} />
    <section className="pricing-hero"><span className="market-overline"><i /> PRICING</span><h1>Pick your<br /><em>pace.</em></h1></section>
    <section className="pricing-plans" aria-label="Plans">
      <article className="pricing-plan">
        <span className="plan-status is-available">AVAILABLE</span>
        <h2>Free</h2>
        <ul>
          <li><Check size={14} />Every free component in the registry</li>
          <li><Check size={14} />Install with the shadcn CLI</li>
          <li><Check size={14} />MIT license file with each component</li>
        </ul>
        <Link className="market-secondary-button" href="/components">Browse components <ArrowRight size={15} /></Link>
      </article>
      <article className="pricing-plan">
        <span className="plan-status">NOT AVAILABLE YET</span>
        <h2>Pro</h2>
        <p>Pro is not available yet. Leave your email to hear when it is.</p>
        <WaitlistForm />
      </article>
    </section>
    <Footer />
  </main>
}
