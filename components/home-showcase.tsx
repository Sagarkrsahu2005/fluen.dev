'use client'

import Link from 'next/link'
import { useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import type { CatalogEntry } from '@/lib/catalog'
import { demos } from '@/components/demos'
import { CopyButton } from '@/components/copy-button'
import { installCommand, SITE_URL } from '@/lib/site'
import { Stage } from '@/components/stage-kit/stage'
import type { Script } from '@/components/stage-kit/act'
import { Window, Prompt, Caret } from '@/components/stage-kit/window'
import './home-showcase.css'

// Home page showcase bento, its own section between the hero and the Components grid.
// Five tiles of illustrated product UI with real content only:
// A a live component in a window, B the real install command typed in a terminal with the CLI's real
// output, C the registry response read at build time, D the first lines of a real SKILL.md, E templates.
// Every tile renders its final picture on the server, so it is there without JavaScript and under
// reduced motion. B and D play once when they scroll into view (Stage + Act), hold the end, and replay
// only from their Replay button. Motion spec: home-showcase.motion.md.

export type RegistryExcerpt = { homepage: string; items: { name: string; type: string; dependencies: string[] }[] }

const LIVE = 'blur-navigation'
const TYPED = 'magnetic-button'
const SKILL = 'interface-critic'

// What the shadcn CLI printed for this command in our Step 4 install test (a temp Next.js app).
const cliOutput = (slug: string) => ['✔ Checking registry.', '✔ Created 2 files:', `  - components/fluen/${slug}.tsx`, `  - components/fluen/${slug}.LICENSE`]

// Tile entrance: each tile reveals once (opacity + 8px rise). Tiles that enter together are staggered
// with shrinking gaps (70, 50, 40, 30ms). Tiles already on screen at load are never hidden, so nothing
// that was painted disappears. Off under reduced motion (the CSS is gated too).
const STAGGER = [0, 70, 120, 160, 190]
function useTileReveal() {
  const ref = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const root = ref.current
    if (!root || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const tiles = [...root.querySelectorAll<HTMLElement>('.hb-tile')]
    const waiting = tiles.filter((tile) => tile.getBoundingClientRect().top > window.innerHeight)
    waiting.forEach((tile) => tile.setAttribute('data-reveal', 'wait'))
    const io = new IntersectionObserver((entries) => {
      const entering = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement)
      entering.sort((a, b) => tiles.indexOf(a) - tiles.indexOf(b)).forEach((tile, i) => {
        tile.style.setProperty('--hb-delay', `${STAGGER[Math.min(i, STAGGER.length - 1)]}ms`)
        tile.setAttribute('data-reveal', 'in')
        io.unobserve(tile)
      })
    }, { threshold: 0.2 })
    waiting.forEach((tile) => io.observe(tile))
    return () => io.disconnect()
  }, [])
  return ref
}

function Tile({ id, label, title, line, className, children, foot }: { id: string; label: string; title: ReactNode; line?: ReactNode; className: string; children?: ReactNode; foot?: ReactNode }) {
  return (
    <article className={`hb-tile ${className}`} aria-labelledby={id}>
      <header className="hb-head">
        <span className="hb-label">{label}</span>
        <h3 id={id}>{title}</h3>
        {line && <p>{line}</p>}
      </header>
      {children && <div className="hb-visual">{children}</div>}
      {foot && <div className="hb-foot">{foot}</div>}
    </article>
  )
}

function Replay({ onReplay, name }: { onReplay: () => void; name: string }) {
  return <button type="button" className="hb-replay" onClick={onReplay} aria-label={`Replay the ${name} demo`}>Replay</button>
}

// A: the real component, live, inside a window. Nothing is scripted: the visitor scrolls it.
function LiveTile({ entry }: { entry: CatalogEntry }) {
  const Demo = demos[entry.slug]
  const command = installCommand(entry.slug)
  const host = SITE_URL.replace(/^https?:\/\//, '')
  return (
    <Tile
      id="hb-live"
      className="hb-a"
      label="Live component"
      title={<Link href={`/components/${entry.slug}`}>{entry.title} runs in this window.</Link>}
      line="Scroll inside it. The bar hides going down and returns going up."
      foot={<div className="hb-command"><code>{command}</code><CopyButton value={command} label={`Copy install command for ${entry.title}`}>Copy</CopyButton></div>}
    >
      <Stage width={520} height={500} compact={{ below: 440, width: 268, height: 340 }} theme="dark" className="hb-stage">
        {(_s, _rect, layout) => (
          // Compact: the path alone, since the host would be cut to an ellipsis
          <Window url={layout === 'compact' ? `/components/${entry.slug}` : `${host}/components/${entry.slug}`} lights="grey" className="hb-window">
            <div className="hb-live">{Demo ? <Demo variant="card" /> : null}</div>
          </Window>
        )}
      </Stage>
    </Tile>
  )
}

// B: the install command typed into a terminal, then the CLI's real output.
type TermState = { cmd: string; out: number; typing: boolean }
function TerminalTile({ entry }: { entry: CatalogEntry }) {
  const [run, setRun] = useState(0)
  const command = installCommand(entry.slug)
  const output = cliOutput(entry.slug)
  const done: TermState = { cmd: command, out: output.length, typing: false }
  // Memoised: Stage restarts when its script changes identity.
  const script = useMemo<Script<TermState>>(() => async (a) => {
    await a.snap({ cmd: '', out: 0, typing: true })
    await a.wait(360) // B lands at 70ms + 280ms; typing starts after it
    await a.type('cmd', command, { interval: 16 })
    await a.set({ typing: false })
    await a.wait(240)
    await a.set({ out: 1 })
    await a.wait(420)
    await a.set({ out: 2 })
    await a.wait(90)
    await a.set({ out: 4 })
  }, [command])
  return (
    <Tile
      id="hb-term"
      className="hb-b"
      label="Install"
      title="One command adds two files."
      line={<>The component and its MIT license. Shown: <Link href={`/components/${entry.slug}`}>{entry.title}</Link>.</>}
      foot={<Replay onReplay={() => setRun(run + 1)} name="terminal" />}
    >
      <Stage key={run} width={520} height={196} compact={{ below: 440, width: 268, height: 300 }} theme="dark" play="once" initial={done} poster={done} script={script} className="hb-stage">
        {(s, _rect, layout) => (
          <Window chrome="terminal" title="my-app" lights="grey" className="hb-term">
            <Prompt path={layout === 'compact' ? '~' : '~/my-app'}>{s.cmd}{s.typing && <Caret still />}</Prompt>
            {output.map((line, i) => <div key={line} className="hb-out" data-shown={i < s.out || undefined}>{line}</div>)}
            <Prompt path={layout === 'compact' ? '~' : '~/my-app'} className="hb-next" data-shown={s.out >= output.length || undefined}><Caret still /></Prompt>
          </Window>
        )}
      </Stage>
    </Tile>
  )
}

// C: the registry response, read with the same function as /api/registry when the site was built.
function RegistryTile({ registry }: { registry: RegistryExcerpt }) {
  const count = registry.items.length
  return (
    <Tile
      id="hb-registry"
      className="hb-c"
      label="Registry"
      title={`The registry serves ${count} ${count === 1 ? 'component' : 'components'}.`}
      line={<>An excerpt of <a href="/api/registry">/api/registry</a>, read when the site was built.</>}
    >
      <Stage width={520} height={196} compact={{ below: 440, width: 268, height: 248 }} theme="dark" className="hb-stage">
        {(_s, _rect, layout) => (
          <Window chrome="hairline" url="GET /api/registry" className="hb-json-window">
            <pre className="hb-json">
              <span>{'{'}</span>
              <span>{'  "name": "fluen",'}</span>
              <span>{'  "items": ['}</span>
              {registry.items.map((item, i) => (
                <span key={item.name} className="hb-hl" style={{ '--hb-i': i } as CSSProperties}>
                  {layout === 'compact'
                    ? `    { "name": "${item.name}" }`
                    : `    { "name": "${item.name}", "dependencies": ${JSON.stringify(item.dependencies)} }`}
                </span>
              ))}
              <span>{'  ]'}</span>
              <span>{'}'}</span>
            </pre>
          </Window>
        )}
      </Stage>
    </Tile>
  )
}

// D: the real first lines of a SKILL.md. The cursor clicks Copy once; the visitor's own click copies.
type SkillState = { copied: boolean }
function SkillTile({ entry }: { entry: CatalogEntry }) {
  const [run, setRun] = useState(0)
  const content = entry.skillContent ?? ''
  const lines = content.split('\n').slice(0, 6)
  const done: SkillState = { copied: false }
  const script = useMemo<Script<SkillState>>(() => async (a) => {
    await a.snap({ copied: false })
    await a.wait(300) // D lands at 260ms in its row
    await a.click('copy')
    await a.set({ copied: true })
    await a.wait(500)
    // Leave the button so the cursor can fade (the kit never fades a cursor that is still hovering)
    await a.move(a.layout === 'compact' ? { x: 240, y: 226 } : { x: 470, y: 190 })
    await a.wait(1000) // "Copied" shows 1.5s in all, the same as the real button
    await a.set({ copied: false })
  }, [])
  return (
    <Tile
      id="hb-skill"
      className="hb-d"
      label="Agent skill"
      title={<Link href="/skills">{entry.title} is a free SKILL.md.</Link>}
      line="Copy it into your agent's skills folder."
      foot={<Replay onReplay={() => setRun(run + 1)} name="skill" />}
    >
      <Stage
        key={run}
        width={520}
        height={204}
        compact={{ below: 440, width: 268, height: 236 }}
        theme="dark"
        play="once"
        initial={done}
        poster={done}
        script={script}
        cursor={{ at: { wide: { x: 470, y: 190 }, compact: { x: 240, y: 226 } }, style: 'arrow', idle: 1200 }}
        className="hb-stage"
      >
        {(s) => (
          <div className="hb-skill">
            <div className="hb-skill-bar">
              <span>SKILL.md</span>
              <CopyButton value={content} label={`Copy ${entry.title} SKILL.md`} shown={s.copied} data-target="copy" data-cursor="pointer">Copy</CopyButton>
            </div>
            <pre>{lines.join('\n')}</pre>
          </div>
        )}
      </Stage>
    </Tile>
  )
}

// E: plain and honest.
function TemplatesTile() {
  return <Tile id="hb-templates" className="hb-e" label="Templates" title="Coming soon: templates." line={<>Not available yet. <Link href="/templates">See the page</Link>.</>} />
}

export function HomeShowcase({ components, skills, registry }: { components: CatalogEntry[]; skills: CatalogEntry[]; registry: RegistryExcerpt }) {
  const ref = useTileReveal()
  const installable = new Set(registry.items.map((item) => item.name))
  const live = components.find((c) => c.slug === LIVE) ?? components[0]
  const typed = components.find((c) => c.slug === TYPED && installable.has(c.slug)) ?? components.find((c) => installable.has(c.slug))
  const skill = skills.find((s) => s.slug === SKILL && s.skillContent) ?? skills.find((s) => s.skillContent)
  return (
    <div className="hb" ref={ref}>
      {live && <LiveTile entry={live} />}
      {typed && <TerminalTile entry={typed} />}
      {registry.items.length > 0 && <RegistryTile registry={registry} />}
      {skill && <SkillTile entry={skill} />}
      <TemplatesTile />
    </div>
  )
}

// Timeline (choreograph). When A, B and C enter together: A 0ms for 300ms, B 70ms for 280ms, C 120ms
// for 280ms. D and E enter in their own row: D 0ms, E 70ms, both 260ms. Inner beats start after their
// tile lands: B types from about 360ms, C's item lines turn accent from 400ms (gaps 40, 35, 30, 25ms),
// D's cursor moves at about 300ms. Still: labels, headlines, lines, window frames, A's live demo and
// its command, and all of E.
