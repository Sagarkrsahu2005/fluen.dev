import type { Metadata } from 'next'
import { Marketplace } from '@/components/marketplace'
import { getPublishedCatalog } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Agent Skills', description: 'Agent-ready SKILL.md packs for more thoughtful interface work.' }

export default async function SkillsPage() {
  return <Marketplace entries={await getPublishedCatalog()} initialType="Skills" />
}
