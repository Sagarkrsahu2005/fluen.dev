import { cms } from '@/lib/cms'

export type CatalogEntry = {
  slug: string
  title: string
  description: string
  type: 'component' | 'template' | 'skill'
  category: string
  tags: string[]
  framework: string
  dependencies: string[]
  free: boolean
  version: string
  license: string
  source: string
  original: boolean
  date?: string
  skillContent?: string
}

type RegistryRecord = Awaited<ReturnType<typeof cms.getEntries<'registry'>>>[number]

export function isPublished(entry: RegistryRecord) {
  return entry.data.status === 'published' && !entry.data.deletedAt
}

export function toCatalogEntry({ slug, title, data }: RegistryRecord): CatalogEntry {
  return {
    slug,
    title,
    description: data.description,
    type: data.type,
    category: data.category,
    tags: data.tags,
    framework: data.framework,
    dependencies: data.dependencies,
    free: data.free,
    version: data.version,
    license: data.license,
    source: data.source,
    original: data.original,
    date: data.date,
    skillContent: data.type === 'skill' && data.free ? data.code : undefined,
  }
}

// Templates are hidden until a real one exists.
export async function getPublishedCatalog(): Promise<CatalogEntry[]> {
  const entries = await cms.getEntries('registry')
  return entries.filter(isPublished).map(toCatalogEntry).filter((entry) => entry.type !== 'template')
}
