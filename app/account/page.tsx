import type { Metadata } from 'next'
import { AccountDashboard } from '@/components/account-dashboard'
import { getPublishedCatalog } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Account', description: 'Fluen accounts are not available yet.' }

export default async function AccountPage() {
  return <AccountDashboard entries={await getPublishedCatalog()} />
}
