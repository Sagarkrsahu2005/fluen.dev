import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ItemDetail } from '@/components/item-detail'
import { getPublishedCatalog } from '@/lib/catalog'
import { cms } from '@/lib/cms'

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const entry = await cms.getEntry('registry', slug)
  if (!entry || entry.data.status !== 'published' || entry.data.deletedAt || entry.data.type !== 'component') return { title: 'Not found — Fluen' }
  return { title: `${entry.title} — Fluen`, description: entry.data.description }
}

export default async function ComponentDetailPage({ params }: Props) {
  const { slug } = await params
  const entry = await cms.getEntry('registry', slug)
  if (!entry || entry.data.status !== 'published' || entry.data.deletedAt || entry.data.type !== 'component') notFound()
  const catalogEntry = {
    slug: entry.slug,
    title: entry.title,
    description: entry.data.description,
    type: entry.data.type,
    category: entry.data.category,
    tags: entry.data.tags,
    framework: entry.data.framework,
    dependencies: entry.data.dependencies,
    free: entry.data.free,
    version: entry.data.version,
    license: entry.data.license,
    source: entry.data.source,
    original: entry.data.original,
    preview: entry.data.preview,
    installCount: entry.data.installCount,
  }
  const related = (await getPublishedCatalog()).filter((item) => item.type === 'component' && item.slug !== slug && (item.category === entry.data.category || item.tags.some((tag) => entry.data.tags.includes(tag)))).slice(0, 3)
  return <ItemDetail entry={catalogEntry} code={entry.data.free ? entry.data.code || null : null} related={related} catalog={await getPublishedCatalog()} />
}
