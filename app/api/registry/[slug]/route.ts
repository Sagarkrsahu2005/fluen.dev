import { cms } from '@/lib/cms'
import { registryLicenseFile } from '@/lib/registry-license'

export const dynamic = 'force-dynamic'

export async function GET(_request: Request, context: { params: Promise<{ slug: string }> }) {
  const { slug } = await context.params
  if (!/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) return Response.json({ error: { code: 'INVALID_SLUG', message: 'Invalid registry item name.' } }, { status: 400 })
  const entry = await cms.getEntry('registry', slug)
  if (!entry || entry.data.status !== 'published' || entry.data.deletedAt || entry.data.type !== 'component') return Response.json({ error: { code: 'NOT_FOUND', message: 'Registry component not found.' } }, { status: 404 })
  if (!entry.data.free) return Response.json({ error: { code: 'PRO_NOT_ENABLED', message: 'Paid registry delivery is not enabled in this preview.' } }, { status: 503 })
  if (!entry.data.original && (entry.data.license !== 'MIT' || !entry.data.code || !entry.data.licenseNotice)) return Response.json({ error: { code: 'LICENSE_RESTRICTION', message: 'This item does not meet Fluen registry license requirements.' } }, { status: 403 })
  const licenseFile = registryLicenseFile({ license: entry.data.license, licenseNotice: entry.data.licenseNotice, source: entry.data.source })
  if (!entry.data.code) return Response.json({ error: { code: 'SOURCE_UNAVAILABLE', message: 'This item does not have installable source yet.' } }, { status: 409 })
  const content = entry.data.code
  return Response.json({
    $schema: 'https://ui.shadcn.com/schema/registry-item.json',
    name: entry.slug,
    type: 'registry:ui',
    title: entry.title,
    description: entry.data.description,
    dependencies: entry.data.dependencies,
    files: [
      { path: `components/fluen/${entry.slug}.tsx`, type: 'registry:ui', content },
      { path: `components/fluen/${entry.slug}.LICENSE`, type: 'registry:file', content: licenseFile },
    ],
    registryDependencies: [],
  })
}
