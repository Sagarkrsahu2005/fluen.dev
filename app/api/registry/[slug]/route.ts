import { cms } from '@/lib/cms'
import { isInstallable, toRegistryItem } from '@/lib/registry'

export const dynamic = 'force-dynamic'

// Serves /api/registry/<name>.json (the URL the shadcn CLI uses) and /api/registry/<name>.
export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const slug = (await context.params).slug.replace(/\.json$/, '')
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return Response.json({ error: { code: 'INVALID_SLUG', message: 'Invalid registry item name.' } }, { status: 400 })
  const entry = await cms.getEntry('registry', slug)
  if (!entry || !isInstallable(entry)) return Response.json({ error: { code: 'NOT_FOUND', message: `No installable component named "${slug}".` } }, { status: 404 })
  return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry-item.json', ...toRegistryItem(entry) })
}
