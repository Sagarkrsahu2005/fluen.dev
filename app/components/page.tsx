import type { Metadata } from 'next'
import { Marketplace } from '@/components/marketplace'
import { getPublishedCatalog } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Components', description: 'React components with live previews. Free components install with the shadcn CLI.' }

export default async function ComponentsPage() {
  return <Marketplace entries={await getPublishedCatalog()} initialType="Components" />
}
