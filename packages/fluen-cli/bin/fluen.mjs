#!/usr/bin/env node
import { mkdir, writeFile } from 'node:fs/promises'
import path from 'node:path'

const [command, name] = process.argv.slice(2)
const usage = 'Usage: npx fluen add <component-name>'
if (command !== 'add' || !name || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(name)) {
  console.error(usage)
  process.exit(2)
}

const registry = process.env.FLUEN_REGISTRY_URL || 'https://fluen.dev/api/registry'
const url = `${registry.replace(/\/$/, '')}/${encodeURIComponent(name)}`
let response
try {
  response = await fetch(url, { headers: { accept: 'application/json' }, signal: AbortSignal.timeout(12000) })
} catch {
  console.error('Could not reach the Fluen registry. Check your connection and try again.')
  process.exit(1)
}

const payload = await response.json().catch(() => null)
if (!response.ok) {
  console.error(payload?.error?.message || `Registry request failed (${response.status}).`)
  process.exit(1)
}
if (!Array.isArray(payload?.files) || payload.files.length === 0) {
  console.error('The registry returned an invalid component package.')
  process.exit(1)
}

const root = process.cwd()
for (const file of payload.files) {
  if (typeof file.path !== 'string' || typeof file.content !== 'string' || !file.path.startsWith(`components/fluen/${name}.`) || file.path.includes('..')) {
    console.error('The registry returned an unsafe file path.')
    process.exit(1)
  }
  const target = path.resolve(root, file.path)
  if (!target.startsWith(`${root}${path.sep}`)) {
    console.error('The registry returned a path outside this project.')
    process.exit(1)
  }
  await mkdir(path.dirname(target), { recursive: true })
  await writeFile(target, file.content, { flag: 'wx' }).catch((error) => {
    if (error.code === 'EEXIST') {
      console.error(`${file.path} already exists. Move or rename it before installing.`)
    } else {
      console.error(`Could not write ${file.path}.`)
    }
    process.exit(1)
  })
  console.log(`Added ${file.path}`)
}
