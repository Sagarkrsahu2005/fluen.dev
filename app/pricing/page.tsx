import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowRight, Check, Minus } from 'lucide-react'
import { MarketplaceHeader } from '@/components/marketplace'
import { getPublishedCatalog } from '@/lib/catalog'
import { FluenLogo } from '@/components/fluen-mark'

export const metadata: Metadata = { title: 'Pricing', description: 'Compare Fluen Free, Pro, and Lifetime plans.' }

const plans = [
  { name: 'Free', price: '₹0', cadence: 'forever', description: 'A useful starting toolkit.', featured: false, rows: ['Open components', 'Public registry installs', 'Community skills', 'Public previews'] },
  { name: 'Pro', price: '₹499', cadence: 'per month', description: 'More room for active projects.', featured: true, rows: ['Everything in Free', 'Pro components and skills', 'Full-page templates', 'Private installs', '7-day trial'] },
  { name: 'Lifetime', price: '₹9,999', cadence: 'one time', description: 'Buy once. Keep building.', featured: false, rows: ['Everything in Pro', 'Future library additions', 'Lifetime access', 'Early feature access', 'No renewal'] },
]
const features = [
  { name: 'Free components', included: [true, true, true] },
  { name: 'Pro source', included: [false, true, true] },
  { name: 'Full-page templates', included: [false, true, true] },
  { name: 'Private installs', included: [false, true, true] },
  { name: 'Trial / billing', included: [false, true, false] },
]
const faqs = [
  ['Can I use Fluen for free?', 'Yes. Free components remain available through the public registry when they meet the published licensing requirements.'],
  ['What happens after a Pro trial?', 'A paid plan would continue after its trial according to the billing terms shown at checkout. Billing is not connected in this preview.'],
  ['Can I cancel a subscription?', 'Subscription management will be available through the account billing portal once payments are connected.'],
  ['Does a preview grant a source license?', 'No. Review each item’s license and source notice before using or redistributing it.'],
]

export default async function PricingPage() {
  const catalog = await getPublishedCatalog()
  return <main className="pricing-page"><MarketplaceHeader entries={catalog}/><section className="pricing-hero"><span className="market-overline"><i/> STRAIGHTFORWARD PLANS</span><h1>Pick your<br/><em>pace.</em></h1><p>Start with the open library. Upgrade for more source, templates, and room to work.</p><span className="trial-note">Pro plans include a 7-day trial. No payment processing is active in this preview.</span></section><section className="plan-cards" aria-label="Available plans">{plans.map((plan) => <article className={`plan-card${plan.featured ? ' plan-card-featured' : ''}`} key={plan.name}><span className="plan-eyebrow">{plan.featured ? 'MOST ROOM' : plan.name === 'Free' ? 'OPEN ACCESS' : 'ONE PAYMENT'}</span><h2>{plan.name}</h2><p>{plan.description}</p><strong>{plan.price}<small> / {plan.cadence}</small></strong><ul>{plan.rows.map((row, index) => <li key={`${plan.name}-${index}`}><Check size={14}/>{row}</li>)}</ul><Link className={plan.featured ? 'market-primary-button' : 'market-secondary-button'} href={plan.name === 'Free' ? '/components' : '/account'}>{plan.name === 'Free' ? 'Browse free' : 'Choose plan'} <ArrowRight size={15}/></Link></article>)}</section><section className="comparison-section"><div className="market-section-heading"><div><span>PLAN DETAILS</span><h2>Compare access</h2></div></div><div className="comparison-table-wrap"><table className="comparison-table"><thead><tr><th scope="col">Included</th>{plans.map((plan) => <th scope="col" key={plan.name}>{plan.name}</th>)}</tr></thead><tbody>{features.map((feature) => <tr key={feature.name}><th scope="row">{feature.name}</th>{feature.included.map((included, index) => <td key={plans[index].name}>{included ? <Check aria-label={`Included for ${plans[index].name}`} size={15}/> : <Minus aria-label={`Not included for ${plans[index].name}`} size={15}/>}</td>)}</tr>)}</tbody></table></div></section><section className="pricing-faq"><div className="market-section-heading"><div><span>FAQ</span><h2>Good to know</h2></div></div><div className="faq-list">{faqs.map(([question, answer]) => <details key={question}><summary>{question}<span>+</span></summary><p>{answer}</p></details>)}</div></section><footer className="market-footer"><FluenLogo size={22} /><span>Tools for thoughtful interfaces.</span><Link href="/docs">Documentation</Link></footer></main>
}
