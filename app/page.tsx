import { Marketplace } from '@/components/marketplace'
import { getPublishedCatalog } from '@/lib/catalog'

export const metadata = {
  title: 'Fluen — Fluent in motion',
  description: 'Browse, preview, and install motion-ready React components, templates, and agent skills.',
}

export default async function Home() {
  const entries = await getPublishedCatalog()
  return <Marketplace entries={entries} />
}
