import type { Metadata } from 'next'
import { AccountDashboard } from '@/components/account-dashboard'
import { getPublishedCatalog } from '@/lib/catalog'

export const metadata: Metadata = { title: 'Account', description: 'Sign in or create a Fluen account and manage your saved items.' }

export default async function AccountPage() {
  return <AccountDashboard entries={await getPublishedCatalog()} />
}
