import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { ItemDetail } from '@/components/item-detail'
import { getPublishedCatalog, isPublished, toCatalogEntry } from '@/lib/catalog'
import { cms } from '@/lib/cms'
import { readComponentSource } from '@/lib/component-source'

type Props = { params: Promise<{ slug: string }> }

async function getComponent(slug: string) {
  const entry = await cms.getEntry('registry', slug)
  return entry && isPublished(entry) && entry.data.type === 'component' ? entry : null
}

// Build every published component page ahead of time.
export async function generateStaticParams() {
  return (await getPublishedCatalog()).filter((entry) => entry.type === 'component').map((entry) => ({ slug: entry.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const entry = await getComponent((await params).slug)
  if (!entry) return { title: 'Not found' }
  return { title: entry.title, description: entry.data.description }
}

export default async function ComponentDetailPage({ params }: Props) {
  const { slug } = await params
  const entry = await getComponent(slug)
  if (!entry) notFound()
  const catalog = await getPublishedCatalog()
  return <ItemDetail entry={toCatalogEntry(entry)} code={entry.data.free && entry.data.original ? readComponentSource(slug) : null} catalog={catalog} />
}
