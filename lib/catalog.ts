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
  preview: string
  installCount: number
  date?: string
  skillContent?: string
}

export async function getPublishedCatalog(): Promise<CatalogEntry[]> {
  const entries = await cms.getEntries('registry')
  return entries.filter((entry) => entry.data.status === 'published' && !entry.data.deletedAt).map(({ slug, title, data }) => ({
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
    preview: data.preview,
    installCount: data.installCount,
    date: data.date,
    skillContent: data.type === 'skill' && data.free ? data.code : undefined,
  }))
}
