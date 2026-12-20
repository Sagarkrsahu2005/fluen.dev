'use client'

import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react'

// One trigger for every bento scene.
// - 'rest' is the final frame. The server renders it, so it is there without JavaScript and under
//   reduced motion, and it is where every scene ends.
// - 'armed' is the first frame, set before paint only for tiles that start below the fold, so nothing
//   already painted ever disappears.
// - 'play' runs the scene once. `run` grows on every play; scenes key their moving parts on it, so a
//   replay mid-scene remounts them cleanly instead of stacking timers. For its first two frames a play
//   sets `snap`: the tile jumps to the first frame with transitions off, so a replay from the final
//   frame never animates backwards first.
// Plays once when 60% of the tile is in view, again on hover (fine pointers only) or keyboard focus,
// and from the Replay button. Leaving the viewport mid-scene jumps to the final frame.

export type ScenePhase = 'rest' | 'armed' | 'play'
export type SceneTrigger<T extends HTMLElement> = {
  ref: React.RefObject<T | null>
  phase: ScenePhase
  run: number
  /** False on the server, without IntersectionObserver, and under reduced motion. */
  motion: boolean
  /** True for the first two frames of a play. */
  snap: boolean
  replay: () => void
}

export function useSceneTrigger<T extends HTMLElement>({ duration, hover = true }: { duration: number; hover?: boolean }): SceneTrigger<T> {
  const ref = useRef<T>(null)
  const [state, setState] = useState<{ phase: ScenePhase; run: number; snap: boolean }>({ phase: 'rest', run: 0, snap: false })
  const [motion, setMotion] = useState(false)
  const phase = useRef<ScenePhase>('rest')
  const played = useRef(false)
  const end = useRef<number | undefined>(undefined)
  const raf = useRef(0)

  const set = useCallback((next: ScenePhase) => {
    phase.current = next
    window.clearTimeout(end.current)
    cancelAnimationFrame(raf.current)
    setState((s) => ({ phase: next, run: next === 'play' ? s.run + 1 : s.run, snap: next === 'play' }))
    if (next !== 'play') return
    played.current = true
    raf.current = requestAnimationFrame(() => { raf.current = requestAnimationFrame(() => setState((s) => ({ ...s, snap: false }))) })
    end.current = window.setTimeout(() => set('rest'), duration)
  }, [duration])

  const replay = useCallback(() => {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches) set('play')
  }, [set])

  // Before paint: arm tiles that start below the fold.
  useLayoutEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    setMotion(true)
    if (el.getBoundingClientRect().top > window.innerHeight) set('armed')
  }, [set])

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) return
    const reduce = matchMedia('(prefers-reduced-motion: reduce)')
    const fine = matchMedia('(hover: hover) and (pointer: fine)')
    const io = new IntersectionObserver(([entry]) => {
      // Once: tiles armed below the fold, and tiles that were partly in view at load and never played.
      if (entry.intersectionRatio >= 0.6 && !played.current && !reduce.matches) set('play')
      else if (!entry.isIntersecting && phase.current === 'play') set('rest')
    }, { threshold: [0, 0.6] })
    io.observe(el)
    const onEnter = () => { if (hover && fine.matches && !reduce.matches && phase.current === 'rest') set('play') }
    const onFocus = (event: FocusEvent) => {
      const target = event.target as HTMLElement
      if (!reduce.matches && phase.current === 'rest' && target.matches(':focus-visible') && !target.closest('[data-scene-own-focus]')) set('play')
    }
    const onReduce = () => { setMotion(!reduce.matches); if (reduce.matches) set('rest') }
    el.addEventListener('pointerenter', onEnter)
    el.addEventListener('focusin', onFocus)
    reduce.addEventListener('change', onReduce)
    return () => {
      io.disconnect()
      el.removeEventListener('pointerenter', onEnter)
      el.removeEventListener('focusin', onFocus)
      reduce.removeEventListener('change', onReduce)
      window.clearTimeout(end.current)
      cancelAnimationFrame(raf.current)
    }
  }, [hover, set])

  return { ref, phase: state.phase, run: state.run, motion, snap: state.snap, replay }
}

// Steps through a scene's beats. `marks` are ms from the start of the scene. Returns how many beats
// have happened: 0 when armed, all of them at rest. The first beat waits two frames so the browser
// paints the first frame and every CSS transition has something to start from.
export function useBeats({ phase, run }: { phase: ScenePhase; run: number }, marks: number[]) {
  const total = marks.length
  const [beat, setBeat] = useState(phase === 'play' || phase === 'armed' ? 0 : total)
  useEffect(() => {
    if (phase !== 'play') { setBeat(phase === 'armed' ? 0 : total); return }
    setBeat(0)
    const timers: number[] = []
    let raf = requestAnimationFrame(() => {
      raf = requestAnimationFrame(() => {
        const start = performance.now()
        marks.forEach((at, i) => timers.push(window.setTimeout(() => setBeat(i + 1), Math.max(0, at - (performance.now() - start)))))
      })
    })
    return () => { cancelAnimationFrame(raf); timers.forEach(window.clearTimeout) }
    // marks are module constants per scene
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase, run, total])
  return beat
}
