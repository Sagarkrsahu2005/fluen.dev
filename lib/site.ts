// Public origin of the deployed site. Set NEXT_PUBLIC_SITE_URL in each environment.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || 'https://fluen-marketplace-build.vercel.app').replace(/\/$/, '')

export function registryItemUrl(name: string) {
  return `${SITE_URL}/api/registry/${name}.json`
}

export function installCommand(name: string) {
  return `npx shadcn add ${registryItemUrl(name)}`
}
