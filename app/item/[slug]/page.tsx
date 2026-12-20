import { redirect } from 'next/navigation'

type Props = { params: Promise<{ slug: string }> }

export default async function LegacyItemPage({ params }: Props) {
  const { slug } = await params
  redirect(`/components/${slug}`)
}
