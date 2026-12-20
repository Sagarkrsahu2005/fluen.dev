import { cms } from '@/lib/cms'
import { isPublished } from '@/lib/catalog'
import { mitLicense } from '@/lib/registry-license'
import { SITE_URL } from '@/lib/site'
import { readComponentSource } from '@/lib/component-source'

type RegistryRecord = NonNullable<Awaited<ReturnType<typeof cms.getEntry<'registry'>>>>

// The registry serves only free, published components that Fluen wrote and that have source.
export function isInstallable(entry: RegistryRecord) {
  return isPublished(entry) && entry.data.type === 'component' && entry.data.free && entry.data.original && entry.data.license === 'MIT' && readComponentSource(entry.slug) !== null
}

// Copyright year is the year the component was first published.
const licenseYear = (date?: string) => (date ? new Date(date).getUTCFullYear() : new Date().getUTCFullYear())

export function toRegistryItem(entry: RegistryRecord) {
  return {
    name: entry.slug,
    type: 'registry:ui',
    title: entry.title,
    description: entry.data.description,
    dependencies: entry.data.dependencies,
    registryDependencies: [],
    files: [
      { path: `components/fluen/${entry.slug}.tsx`, type: 'registry:file', target: `components/fluen/${entry.slug}.tsx`, content: readComponentSource(entry.slug) as string },
      { path: `components/fluen/${entry.slug}.LICENSE`, type: 'registry:file', target: `components/fluen/${entry.slug}.LICENSE`, content: mitLicense(licenseYear(entry.data.date)) },
    ],
    meta: { license: entry.data.license, source: entry.data.source, version: entry.data.version },
  }
}

export async function getRegistryIndex() {
  const entries = await cms.getEntries('registry')
  return {
    $schema: 'https://ui.shadcn.com/schema/registry.json',
    name: 'fluen',
    homepage: SITE_URL,
    items: entries.filter(isInstallable).map(toRegistryItem),
  }
}
