'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { Check, Copy, ExternalLink } from 'lucide-react'

type TileProps = {
  className?: string
  label: string
  title: string
  description: string
  children: React.ReactNode
  href?: string
}

function RevealTile({ className = '', label, title, description, children, href }: TileProps) {
  const tileRef = useRef<HTMLElement>(null)
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const node = tileRef.current
    if (!node) return
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setVisible(true)
        observer.disconnect()
      }
    }, { rootMargin: '0px 0px -48px 0px', threshold: 0.08 })
    observer.observe(node)
    return () => observer.disconnect()
  }, [])

  const content = <>
    <div className="bento-tile-heading">
      <span className="bento-eyebrow">{label}</span>
      <h3>{title}</h3>
      <p>{description}</p>
    </div>
    <div className="bento-demo">{visible ? children : null}</div>
    {href && <span className="bento-open-hint">Explore registry <ExternalLink size={12} /></span>}
  </>

  return (
    <article ref={tileRef} className={`bento-tile ${className}${visible ? ' is-visible' : ''}`}>
      {href ? <Link href={href} className="bento-tile-link" aria-label={`${title}: ${description}`}>{content}</Link> : content}
    </article>
  )
}

function GalleryDemo() {
  return <div className="bento-gallery-demo">
    <div className="bento-gallery-card gallery-card-back"><span>01 / ORBIT</span><i className="gallery-orbit" /></div>
    <div className="bento-gallery-card gallery-card-mid"><span>02 / BUTTON</span><i className="gallery-button">Move forward <b>↗</b></i></div>
    <div className="bento-gallery-card gallery-card-front"><span>03 / TYPE</span><strong>Make room<br /><em>to move.</em></strong></div>
    <span className="bento-gallery-badge">FREE <i /> PRO</span>
    <span className="bento-demo-caption">COMPONENTS / LIVE</span>
  </div>
}

function CommandDemo() {
  return <div className="bento-command-demo">
    <div className="bento-command-top"><span /><span /><span /><small>TERMINAL</small></div>
    <div className="bento-command-line"><i>$</i><span>npx fluen add magnetic-button</span><Check className="bento-command-check" size={14} /></div>
    <span className="bento-command-result">Added to your project</span>
  </div>
}

function ThemeDemo() {
  return <div className="bento-theme-demo">
    <div className="bento-theme-card theme-card-dark"><span>YOUR INTERFACE</span><strong>Made to<br /><em>move.</em></strong><i /></div>
    <div className="bento-theme-card theme-card-light"><span>YOUR INTERFACE</span><strong>Made to<br /><em>move.</em></strong><i /></div>
    <span className="bento-theme-label">DARK <i /> LIGHT</span>
  </div>
}

function MotionDemo() {
  return <div className="bento-motion-demo">
    <span className="motion-axis motion-axis-x">TIME</span>
    <span className="motion-axis motion-axis-y">DISTANCE</span>
    <svg viewBox="0 0 360 112" role="presentation" className="bento-motion-chart">
      <path className="motion-guide" d="M20 94H340M20 18V94" />
      <path className="motion-curve motion-curve-rest" d="M20 94 C84 94 120 82 159 49 S249 18 340 18" />
      <path className="motion-curve motion-curve-hover" d="M20 94 C40 94 42 19 110 18 S286 18 340 18" />
      <circle className="motion-dot" r="5"><animateMotion dur="3.4s" repeatCount="indefinite" path="M20 94 C84 94 120 82 159 49 S249 18 340 18" /></circle>
    </svg>
    <span className="bento-motion-ease">EASE OUT / 420ms</span>
  </div>
}

function SkillDemo() {
  const [copied, setCopied] = useState(false)
  const copySkill = async () => {
    try {
      await navigator.clipboard.writeText('---\\nname: interface-craft\\ndescription: Build considered, motion-aware interfaces.\\n---\\nUse meaningful transitions. Respect reduced motion. Keep every interaction clear.')
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1500)
    } catch {
      setCopied(false)
    }
  }

  return <div className="bento-skill-demo">
    <div className="bento-skill-top"><span>SKILL.md</span><button type="button" onClick={copySkill} aria-label="Copy the skill snippet"><Copy size={11} />{copied ? 'Copied' : 'Copy'}</button></div>
    <div className="bento-skill-window"><pre>{`---\nname: interface-craft\ndescription: Build considered,\n  motion-aware interfaces.\n---\n\nUse meaningful transitions.\nRespect reduced motion.\nKeep every interaction clear.`}</pre></div>
  </div>
}

function TemplatesDemo() {
  return <div className="bento-template-demo">
    <div className="bento-template-sheet template-sheet-back"><span>STORY / 01</span><i /><b>Field notes</b></div>
    <div className="bento-template-sheet template-sheet-mid"><span>STUDIO / 02</span><i /><b>Open space</b></div>
    <div className="bento-template-sheet template-sheet-front"><span>FOLIO / 03</span><i /><b>Selected work</b></div>
    <span className="bento-template-caption">THOUGHTFUL STARTING POINTS</span>
  </div>
}

function RegistryDemo() {
  return <div className="bento-registry-demo">
    <div className="bento-registry-top"><span>GET</span><span>/api/registry</span><i>200</i></div>
    <pre><span>{'{'}</span>{'\n  "name": '}<em>"fluen-registry"</em>{',\n  "version": '}<em>"1.0.0"</em>{',\n  "items": ['}<strong>{'\n    "magnetic-button",\n    "orbit-badge",\n    "soft-geometry-card"'}</strong>{'\n  ]\n}'}</pre>
  </div>
}

export function FluenBento() {
  return <section className="fluen-bento" aria-labelledby="fluen-bento-title">
    <div className="bento-intro">
      <span className="bento-intro-label">A SMALLER, MORE CONSIDERED TOOLKIT</span>
      <h2 id="fluen-bento-title">Good interfaces<br /><em>have a feeling.</em></h2>
    </div>
    <div className="bento-grid">
      <RevealTile className="bento-live" label="01 / THE LIBRARY" title="Live previews" description="Feel every detail before it reaches your product."><GalleryDemo /></RevealTile>
      <RevealTile className="bento-command" label="02 / INSTALL" title="One command" description="Thoughtful building blocks, right where you work."><CommandDemo /></RevealTile>
      <RevealTile className="bento-themes" label="03 / YOUR THEME" title="Dark and light" description="The same component, at home in either mode."><ThemeDemo /></RevealTile>
      <RevealTile className="bento-motion" label="04 / MOTION" title="Motion that respects you" description="A little movement, tuned to feel just right."><MotionDemo /></RevealTile>
      <RevealTile className="bento-skills" label="05 / AGENT SKILLS" title="Agent skills" description="Give your coding agent a more considered eye."><SkillDemo /></RevealTile>
      <RevealTile className="bento-templates" label="06 / STARTING POINTS" title="Templates" description="A complete canvas, ready for your next idea."><TemplatesDemo /></RevealTile>
      <RevealTile className="bento-registry" label="07 / OPEN SOURCE" title="Open registry" description="A public, inspectable catalog for your tools." href="/api/registry"><RegistryDemo /></RevealTile>
    </div>
  </section>
}
