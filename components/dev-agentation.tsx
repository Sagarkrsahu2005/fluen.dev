'use client'

import dynamic from 'next/dynamic'

// Agentation feedback toolbar, development only (dev dependency, PolyForm Shield 1.0.0 license).
// The import sits behind a NODE_ENV check that the build replaces with a constant, so production
// builds drop the branch and never emit or load the package.
const Toolbar = process.env.NODE_ENV === 'development'
  ? dynamic(() => import('agentation').then((m) => m.Agentation), { ssr: false })
  : () => null

export function DevAgentation() {
  return <Toolbar />
}
