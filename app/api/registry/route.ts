import { cms } from '@/lib/cms'
import { registryLicenseFile } from '@/lib/registry-license'

export const dynamic = 'force-dynamic'

export async function GET() {
  const entries = await cms.getEntries('registry')
  const items = entries
    .filter((entry) => entry.data.status === 'published' && !entry.data.deletedAt && entry.data.type === 'component' && entry.data.free && Boolean(entry.data.code))
    .filter((entry) => entry.data.original || (entry.data.license === 'MIT' && entry.data.source && entry.data.licenseNotice))
    .map((entry) => ({
      name: entry.slug,
      type: 'registry:ui',
      title: entry.title,
      description: entry.data.description,
      dependencies: entry.data.dependencies,
      files: [
        { path: `components/fluen/${entry.slug}.tsx`, type: 'registry:ui', content: entry.data.code as string },
        { path: `components/fluen/${entry.slug}.LICENSE`, type: 'registry:file', content: registryLicenseFile({ license: entry.data.license, licenseNotice: entry.data.licenseNotice, source: entry.data.source }) },
      ],
      registryDependencies: [],
    }))
  return Response.json({ $schema: 'https://ui.shadcn.com/schema/registry.json', name: 'fluen', homepage: 'https://fluen.dev', items })
}
