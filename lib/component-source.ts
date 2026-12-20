import { readFileSync } from 'node:fs'
import { join } from 'node:path'

// Component source lives in registry/fluen/<slug>.tsx. The registry API and the Code tab both read it from there,
// so what you see on the site is exactly what `npx shadcn add` installs.
export function readComponentSource(slug: string): string | null {
  if (!/^[a-z0-9-]+$/.test(slug)) return null
  try {
    return readFileSync(join(process.cwd(), 'registry', 'fluen', `${slug}.tsx`), 'utf8')
  } catch {
    return null
  }
}
