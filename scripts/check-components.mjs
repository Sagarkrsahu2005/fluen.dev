// Checks every component in registry/fluen before it ships through the registry.
// Run: npm run check:components
import { readdirSync, readFileSync, existsSync } from 'node:fs'
import { join } from 'node:path'

const root = new URL('..', import.meta.url).pathname
const dir = join(root, 'registry', 'fluen')
const MOTION_PROPS = new Set(['transform', 'translate', 'scale', 'rotate', 'opacity'])
const files = readdirSync(dir).filter((file) => file.endsWith('.tsx'))
let failures = 0

const fail = (file, message) => {
  failures++
  console.log(`  FAIL ${message}`)
}

// Very small frontmatter reader: enough for `dependencies: ["a", "b"]`.
function declaredDependencies(slug) {
  const md = join(root, '.v0-cms', 'registry', `${slug}.md`)
  if (!existsSync(md)) return null
  const line = readFileSync(md, 'utf8').split('\n').find((l) => l.startsWith('dependencies:'))
  return line ? JSON.parse(line.slice('dependencies:'.length).trim()) : []
}

for (const file of files) {
  const slug = file.replace(/\.tsx$/, '')
  const source = readFileSync(join(dir, file), 'utf8')
  console.log(`${slug}`)
  const before = failures

  // 1. Self-contained: no site imports, and every package import is declared.
  const imports = [...source.matchAll(/^\s*import\s[^'"]*['"]([^'"]+)['"]/gm)].map((m) => m[1])
  const packages = [...new Set(imports.map((i) => (i.startsWith('@') ? i.split('/').slice(0, 2).join('/') : i.split('/')[0])))]
  for (const spec of imports) {
    if (spec.startsWith('@/') || spec.startsWith('.') || spec.startsWith('~')) fail(file, `imports site code: ${spec}`)
  }
  if (/\bcn\(/.test(source)) fail(file, 'uses cn()')
  const declared = declaredDependencies(slug)
  if (declared === null) fail(file, `no registry entry .v0-cms/registry/${slug}.md`)
  else {
    for (const pkg of packages) if (pkg !== 'react' && !declared.includes(pkg)) fail(file, `imports ${pkg} but it is not in dependencies`)
    for (const dep of declared) if (!packages.includes(dep)) fail(file, `declares ${dep} but does not import it`)
  }

  // 2. Styles: one CSS string in the file.
  const css = source.match(/const css = `([\s\S]*?)`/)?.[1]
  if (!css) {
    fail(file, 'no `const css = `...`` block')
    continue
  }

  // 3. Reduced motion.
  if (!/@media\s*\(prefers-reduced-motion:\s*reduce\)/.test(css)) fail(file, 'no prefers-reduced-motion: reduce block in CSS')

  // 4. Custom properties for colour, timing and easing.
  const vars = [...css.matchAll(/(--fluen-[\w-]+)\s*:\s*([^;]+);/g)].map(([, name, value]) => ({ name, value: value.trim() }))
  if (!vars.some((v) => /^(#[0-9a-f]{3,8}|rgb|hsl|oklch|color-mix|currentColor|transparent)/i.test(v.value))) fail(file, 'no colour custom property')
  if (!vars.some((v) => /^\d+(\.\d+)?m?s$/.test(v.value))) fail(file, 'no duration custom property')
  if (!vars.some((v) => /^(cubic-bezier|linear|ease|steps)/.test(v.value))) fail(file, 'no easing custom property')

  // 5. Motion only on transform and opacity, timed by custom properties.
  for (const [, value] of css.matchAll(/(?:^|[;{\s])transition\s*:\s*([^;]+);/g)) {
    if (value.trim() === 'none') continue
    for (const part of value.split(',')) {
      const prop = part.trim().split(/\s+/)[0]
      if (!MOTION_PROPS.has(prop)) fail(file, `transitions "${prop}" (only transform, translate, scale, rotate, opacity)`)
      if (!/var\(--fluen-[\w-]+\)/.test(part)) fail(file, `transition "${part.trim()}" does not use a custom property for timing`)
    }
  }
  for (const [, value] of css.matchAll(/transition-property\s*:\s*([^;]+);/g)) {
    for (const prop of value.split(',').map((p) => p.trim())) if (!MOTION_PROPS.has(prop)) fail(file, `transition-property ${prop}`)
  }
  for (const [, body] of css.matchAll(/@keyframes\s+[\w-]+\s*\{((?:[^{}]*\{[^}]*\})*)\s*\}/g)) {
    for (const [, prop] of body.matchAll(/([\w-]+)\s*:/g)) if (!MOTION_PROPS.has(prop)) fail(file, `keyframes animate "${prop}"`)
  }
  for (const [, value] of css.matchAll(/(?:^|[;{\s])animation\s*:\s*([^;]+);/g)) {
    if (value.trim() !== 'none' && !/var\(--fluen-[\w-]+\)/.test(value)) fail(file, `animation "${value.trim()}" does not use a custom property for timing`)
  }
  if (/transition\s*:\s*all\b/.test(css)) fail(file, 'transition: all')
  if (/scale\(0\)/.test(css)) fail(file, 'scale(0)')

  // 6. Hover motion only for fine pointers.
  const hoverOutsideGate = css.replace(/@media\s*\(hover:\s*hover\)\s*and\s*\(pointer:\s*fine\)\s*\{(?:[^{}]*\{[^}]*\})*\s*\}/g, '')
  for (const [, block] of hoverOutsideGate.matchAll(/:hover[^{]*\{([^}]*)\}/g)) {
    if (/\b(transform|translate|scale|rotate)\s*:/.test(block)) fail(file, ':hover moves the element outside (hover: hover) and (pointer: fine)')
  }

  if (failures === before) console.log('  ok')
}

if (!files.length) {
  console.log('No components in registry/fluen.')
  process.exit(1)
}
console.log(failures ? `\n${failures} problem(s).` : `\nAll ${files.length} component(s) pass.`)
process.exit(failures ? 1 : 0)
