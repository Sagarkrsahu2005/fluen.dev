'use client'

import type { ComponentType } from 'react'
import { MagneticButton } from '@/registry/fluen/magnetic-button'

// One demo per registry component. `variant` is 'card' in the gallery and 'page' on the item page.
// Demos use the real components with their default styles; they show placeholder shapes, not invented content.
export type DemoProps = { variant: 'card' | 'page' }

function MagneticButtonDemo({ variant }: DemoProps) {
  return <div className="demo-center"><MagneticButton>{variant === 'page' ? 'Move the cursor close' : 'Hover near me'}</MagneticButton></div>
}

export const demos: Record<string, ComponentType<DemoProps>> = {
  'magnetic-button': MagneticButtonDemo,
}
