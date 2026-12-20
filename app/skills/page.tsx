import type { Metadata } from 'next'
import { Marketplace } from '@/components/marketplace'
import { getPublishedCatalog } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Agent Skills', description: 'SKILL.md files for coding agents. Each one covers one task.' }

export default async function SkillsPage() {
  return <Marketplace entries={await getPublishedCatalog()} initialType="Skills" />
}
