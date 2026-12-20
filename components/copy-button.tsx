'use client'

import { useEffect, useRef, useState, type ReactNode } from 'react'
import { Check, Copy } from 'lucide-react'

// Copies `value`, shows "Copied" for 1.5s, and announces the result in a separate polite status region
// (the button's own label stays stable, so screen readers are not told the button was renamed).
export function CopyButton({ value, label, children, className = 'copy-install' }: { value: string; label: string; children: ReactNode; className?: string }) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle')
  const timer = useRef<number | undefined>(undefined)
  useEffect(() => () => window.clearTimeout(timer.current), [])
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setState('copied')
    } catch {
      setState('failed')
    }
    window.clearTimeout(timer.current)
    timer.current = window.setTimeout(() => setState('idle'), 1500)
  }
  return (
    <>
      <button type="button" className={className} onClick={copy} aria-label={label}>
        {state === 'copied' ? <Check size={13} aria-hidden="true" /> : <Copy size={13} aria-hidden="true" />}
        <span aria-hidden="true">{state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy failed' : children}</span>
      </button>
      <span className="sr-only" role="status" aria-live="polite">{state === 'copied' ? 'Copied to clipboard' : state === 'failed' ? 'Copy failed' : ''}</span>
    </>
  )
}
