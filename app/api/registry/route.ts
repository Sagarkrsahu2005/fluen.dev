import { getRegistryIndex } from '@/lib/registry'

export const dynamic = 'force-dynamic'

export async function GET() {
  return Response.json(await getRegistryIndex())
}
