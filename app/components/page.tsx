import type { Metadata } from 'next'
import { Marketplace } from '@/components/marketplace'
import { getPublishedCatalog } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Components', description: 'Browse, preview, and install considered React UI components from Fluen.' }

export default async function ComponentsPage() {
  return <Marketplace entries={await getPublishedCatalog()} initialType="Components" />
}
