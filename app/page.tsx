import { Marketplace } from '@/components/marketplace'
import { getPublishedCatalog } from '@/lib/catalog'

export const metadata = {
  title: { absolute: 'Fluen' },
  description: 'React components and agent skills. Free components install with the shadcn CLI and include an MIT license file.',
}

export default async function Home() {
  const entries = await getPublishedCatalog()
  return <Marketplace entries={entries} />
}
