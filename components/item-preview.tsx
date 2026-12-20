'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { CatalogEntry } from '@/lib/catalog'
import { demos } from '@/components/demos'

export { demos }

// Mounts children the first time the box comes within 200px of the viewport, then keeps them.
// The box has a fixed height in CSS, so mounting does not shift layout.
export function LazyMount({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const [shown, setShown] = useState(false)
  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (!('IntersectionObserver' in window)) {
      setShown(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setShown(true)
        observer.disconnect()
      }
    }, { rootMargin: '200px 0px' })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])
  return <div ref={ref} className={className}>{shown ? children : null}</div>
}

function skillExcerpt(entry: CatalogEntry) {
  if (entry.skillContent) return entry.skillContent.split('\n').slice(0, 9).join('\n')
  return `---\nname: ${entry.slug}\ndescription: ${entry.description}\n---`
}

export function ItemPreview({ entry, variant = 'card' }: { entry: CatalogEntry; variant?: 'card' | 'page' }) {
  const Demo = demos[entry.slug]
  // The item page shows its demo right away, so its height is known on first paint. Gallery cards mount lazily.
  if (Demo && variant === 'page') return <div className="item-preview"><Demo variant="page" /></div>
  if (Demo) return <LazyMount className="item-preview"><Demo variant={variant} /></LazyMount>
  if (entry.type === 'skill') return <div className="item-preview item-preview-skill"><pre>{skillExcerpt(entry)}</pre></div>
  return <div className="item-preview item-preview-empty"><span>No preview</span></div>
}
