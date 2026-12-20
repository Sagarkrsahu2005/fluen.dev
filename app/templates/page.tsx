import type { Metadata } from 'next'
import { Marketplace } from '@/components/marketplace'
import { getPublishedCatalog } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Templates', description: 'Thoughtful full-page templates, ready to make your own.' }

export default async function TemplatesPage() {
  return <Marketplace entries={await getPublishedCatalog()} initialType="Templates" />
}
