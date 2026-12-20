'use client'

import Link from 'next/link'
import { useState } from 'react'
import { ArrowRight, ArrowUpRight, Check, Copy, LockKeyhole, Monitor, Moon, Smartphone, Sun } from 'lucide-react'
import type { CatalogEntry } from '@/lib/catalog'
import { MarketplaceHeader } from '@/components/marketplace'
import { FluenLogo } from '@/components/fluen-mark'

const previewMarkup: Record<string, string> = {
  motion: '<div class="orbit"><i></i><i></i><b></b><small>ORBIT / 01</small></div>',
  button: '<button class="button">Magnetic Button <b>↗</b></button>',
  type: '<div class="type"><small>MAKE ROOM</small><strong>for the<br><em>unexpected.</em></strong></div>',
  card: '<div class="card"><small>FIELD NOTE — 04</small><strong>Soft<br>geometry</strong><i></i></div>',
  bars: '<div class="bars"><span></span><span></span><span></span><span></span><span></span><span></span></div>',
  cursor: '<div class="type"><strong>good things<br>take a little<br><em>movement</em></strong></div>',
  stack: '<div class="type"><small>01 / INTRODUCING</small><strong>Less, but<br><em>in motion.</em></strong></div>',
}

function livePreview(entry: CatalogEntry, light: boolean) {
  const content = previewMarkup[entry.preview] || previewMarkup.motion
  const background = light ? '#eeeee8' : '#161714'
  const foreground = light ? '#161714' : '#eeeee8'
  return `<!doctype html><html><head><meta name="viewport" content="width=device-width,initial-scale=1"><style>*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:${background};color:${foreground};font-family:Arial,sans-serif;overflow:hidden}.orbit{width:250px;height:190px;position:relative;display:grid;place-items:center}.orbit i{position:absolute;width:210px;height:70px;border:1px solid #c5ee6780;border-radius:50%;transform:rotate(-30deg);animation:spin 16s linear infinite}.orbit i:nth-child(2){width:190px;height:120px;transform:rotate(58deg);border-color:${foreground}35}.orbit b{width:68px;height:68px;background:radial-gradient(circle at 30% 25%,#f3ffd5,#c5ee67 48%,#607b38);border-radius:50%;animation:float 3s ease-in-out infinite}.orbit small{position:absolute;bottom:0;font:9px monospace;letter-spacing:.12em;opacity:.6}.button{background:#c5ee67;color:#161714;border:0;border-radius:4px;padding:15px 20px;font-size:12px;font-weight:600;cursor:pointer;box-shadow:0 10px 24px #0002;transform-style:preserve-3d;transition:transform .22s cubic-bezier(.2,.8,.2,1),box-shadow .22s}.button:hover,.button:focus-visible{transform:translate3d(0,-4px,0) rotateX(7deg) rotateY(-8deg) scale(1.03);box-shadow:0 16px 30px #0003}.button b{margin-left:20px}.type{display:flex;flex-direction:column;gap:14px}.type small{color:#c5ee67;font:9px monospace;letter-spacing:.12em}.type strong,.card strong{font:48px/.98 Georgia,serif;letter-spacing:-.05em}.type em{color:#c5ee67;font-weight:400}.card{width:210px;height:180px;background:#c5ee67;color:#161714;padding:15px;display:flex;flex-direction:column;justify-content:space-between;position:relative;overflow:hidden}.card strong{font-size:34px;z-index:1}.card small{font:8px monospace}.card i{position:absolute;width:100px;height:100px;border:1px solid #16171466;border-radius:50%;right:-15px;top:35px}.bars{display:flex;align-items:end;gap:9px;height:150px}.bars span{width:22px;height:55%;background:#c5ee67;animation:bars 1s ease-in-out infinite alternate}.bars span:nth-child(2){height:70%;animation-delay:.2s}.bars span:nth-child(3){height:40%;animation-delay:.4s}.bars span:nth-child(4){height:90%;animation-delay:.1s}.bars span:nth-child(5){height:62%;animation-delay:.3s}.bars span:nth-child(6){height:100%;animation-delay:.5s}@keyframes spin{to{rotate:360deg}}@keyframes float{50%{transform:translateY(-8px);border-radius:42% 58% 50% 50%}}@keyframes bars{to{transform:scaleY(.6)}}@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation-duration:.01ms!important;animation-iteration-count:1!important}}</style></head><body>${content}</body></html>`
}

export function ItemDetail({ entry, code, related, catalog }: { entry: CatalogEntry; code: string | null; related: CatalogEntry[]; catalog: CatalogEntry[] }) {
  const [tab, setTab] = useState<'Preview' | 'Code' | 'Props' | 'Usage'>('Preview')
  const [installTab, setInstallTab] = useState<'CLI' | 'shadcn' | 'Manual'>('CLI')
  const [light, setLight] = useState(true)
  const [mobile, setMobile] = useState(false)
  const [copied, setCopied] = useState(false)
  const installCommand = installTab === 'CLI' ? `npx fluen add ${entry.slug}` : installTab === 'shadcn' ? `npx shadcn@latest add https://fluen.dev/api/registry/${entry.slug}` : code || `Install with: npx fluen add ${entry.slug}`
  const copy = async (value: string) => {
    try { await navigator.clipboard.writeText(value); setCopied(true); window.setTimeout(() => setCopied(false), 1500) } catch { setCopied(false) }
  }
  const preview = livePreview(entry, light)
  return <main className="item-shell"><MarketplaceHeader entries={catalog}/><div className="item-breadcrumb"><Link href="/components">COMPONENTS</Link><span>/</span>{entry.category.toUpperCase()}<span>/</span>{entry.title.toUpperCase()}</div>
    <div className="item-title-row"><div><span className="market-overline"><i/> {entry.category.toUpperCase()} · {entry.framework.toUpperCase()}</span><h1>{entry.title}</h1><p>{entry.description}</p></div><span className={`product-badge ${entry.free ? 'is-free' : 'is-pro'}`}>{entry.free ? 'FREE' : 'PRO'}</span></div>
    <section className="item-workspace"><div className="item-toolbar"><div className="item-tabs" role="tablist" aria-label="Component content">{(['Preview', 'Code', 'Props', 'Usage'] as const).map((name) => <button key={name} role="tab" aria-selected={tab === name} className={tab === name ? 'selected' : ''} onClick={() => setTab(name)}>{name}</button>)}</div>{tab === 'Preview' && <div className="preview-controls"><button aria-label={light ? 'Use dark preview' : 'Use light preview'} onClick={() => setLight(!light)}>{light ? <Sun size={15}/> : <Moon size={15}/>}<span>{light ? 'Light' : 'Dark'}</span></button><button aria-label={mobile ? 'Use desktop preview' : 'Use mobile preview'} onClick={() => setMobile(!mobile)}>{mobile ? <Monitor size={15}/> : <Smartphone size={15}/>}<span>{mobile ? 'Desktop' : 'Mobile'}</span></button></div>}</div>
      {tab === 'Preview' && <div className="item-preview-stage"><div className={`item-preview-frame${mobile ? ' is-mobile' : ''}`}><iframe title={`${entry.title} responsive preview`} sandbox="" srcDoc={preview}/></div></div>}
      {tab === 'Code' && <div className="item-code-panel">{entry.free && code ? <pre><code>{code}</code></pre> : <div className="item-locked-code"><div className="locked-code-ghost" aria-hidden="true"><code>export function Component() &#123;\n  return &lt;div className=&quot;motion-panel&quot;&gt;\n    &lt;AnimatedLayer /&gt;\n  &lt;/div&gt;\n&#125;</code></div><LockKeyhole size={22}/><h2>Source included with Pro</h2><p>Preview the component, then unlock its implementation and install it from the registry.</p><Link href="/pricing" className="market-primary-button">Explore Pro <ArrowUpRight size={14}/></Link></div>}</div>}
      {tab === 'Props' && <div className="item-info-panel"><h2>Component details</h2><dl>{[['Framework', entry.framework], ['Category', entry.category], ['Version', entry.version], ['License', entry.license], ['Dependencies', entry.dependencies.length ? entry.dependencies.join(', ') : 'None']].map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl></div>}
      {tab === 'Usage' && <div className="item-info-panel"><h2>Usage</h2><p>Install the component with the Fluen CLI, then import it into the part of your interface where it belongs.</p><pre><code>{`import { ${entry.title.replace(/\s+/g, '')} } from '@/components/fluen/${entry.slug}'`}</code></pre><p>Check the component&apos;s props and dependencies before adding it to a production flow.</p></div>}
    </section>
    <section className="install-panel"><div><span className="market-overline"><i/> INSTALL THIS COMPONENT</span><h2>Make it yours.</h2></div><div className="install-command"><div className="install-tabs" role="tablist" aria-label="Install method">{(['CLI', 'shadcn', 'Manual'] as const).map((name) => <button key={name} className={installTab === name ? 'selected' : ''} role="tab" aria-selected={installTab === name} onClick={() => setInstallTab(name)}>{name}</button>)}</div><div className="install-command-code"><code>{installCommand}</code><button aria-label="Copy install instructions" onClick={() => copy(installCommand)}>{copied ? <Check size={15}/> : <Copy size={15}/>}<span>{copied ? 'Copied' : 'Copy'}</span></button></div></div></section>
    <div className="item-meta-grid"><section><span className="item-meta-label">DEPENDENCIES</span><p>{entry.dependencies.length ? entry.dependencies.join(', ') : 'No additional dependencies.'}</p></section><section><span className="item-meta-label">LICENSE / VERSION</span><p>{entry.license} <i>·</i> v{entry.version}</p></section><section><span className="item-meta-label">INSTALLS</span><p>{entry.installCount >= 10 ? entry.installCount.toLocaleString() : 'New release'}</p></section></div>
    {related.length > 0 && <section className="related-items"><div className="market-section-heading"><div><span>KEEP BUILDING</span><h2>Related components</h2></div><Link href="/components">Browse all <ArrowRight size={15}/></Link></div><div className="related-grid">{related.map((item) => <Link href={`/components/${item.slug}`} key={item.slug}><span>{item.title}</span><span className={`product-badge ${item.free ? 'is-free' : 'is-pro'}`}>{item.free ? 'FREE' : 'PRO'}</span><ArrowUpRight size={14}/></Link>)}</div></section>}
    <footer className="market-footer"><FluenLogo size={22} /><span>Tools for thoughtful interfaces.</span><Link href="/docs">Documentation</Link></footer></main>
}
