import { Marketplace } from '@/components/marketplace'
import { getPublishedCatalog } from '@/lib/catalog'
import { getRegistryIndex } from '@/lib/registry'

export const metadata = {
  title: { absolute: 'Fluen' },
  description: 'React components and agent skills. Free components install with the shadcn CLI and include an MIT license file.',
}

export default async function Home() {
  const entries = await getPublishedCatalog()
  // The /api/registry response, built by the same function as the route, read when the page is built.
  const index = await getRegistryIndex()
  const registry = { homepage: index.homepage, items: index.items.map(({ name, type, dependencies }) => ({ name, type, dependencies })) }
  return <Marketplace entries={entries} registry={registry} />
}
