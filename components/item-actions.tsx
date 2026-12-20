'use client'

import { useState } from 'react'
import { Check, Copy } from 'lucide-react'

export function ItemActions({ code, slug, sourceLabel, installable }: { code: string; slug: string; sourceLabel: string; installable: boolean }) {
  const [tab, setTab] = useState<'source' | 'install'>('source')
  const [copied, setCopied] = useState(false)
  const install = `npx fluen add ${slug}`
  const copy = async () => {
    await navigator.clipboard.writeText(tab === 'source' ? code : install)
    setCopied(true)
    window.setTimeout(() => setCopied(false), 1600)
  }
  return <>
    {installable ? <div className="code-tabs" role="tablist" aria-label="Install methods"><button className={tab === 'source' ? 'selected' : ''} role="tab" aria-selected={tab === 'source'} onClick={() => setTab('source')}>{sourceLabel}</button><button className={tab === 'install' ? 'selected' : ''} role="tab" aria-selected={tab === 'install'} onClick={() => setTab('install')}>Install</button></div> : <span className="source-label">{sourceLabel}</span>}
    <pre><code>{tab === 'source' ? code : install}</code></pre>
    <div className="detail-code-actions"><button onClick={copy}>{copied ? <Check size={14}/> : <Copy size={14}/>} {copied ? 'Copied' : tab === 'source' ? 'Copy source' : 'Copy install command'}</button></div>
  </>
}
