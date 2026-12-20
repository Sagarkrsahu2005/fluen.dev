import type { ReactNode } from 'react'

// Fluen's own cursor glyphs. Not copied from stageshow: its kit/cursors.tsx draws macOS system
// cursors, which we leave out. These are plain generic shapes under the export names that
// cursor.tsx imports. The home page uses the "arrow" style, which only shows the pointer
// (cursor.tsx's own solid arrow) and the I-beam below; the rest exist so the imports resolve.

const ink = 'var(--ss-cursor-line, #111210)'
const edge = 'var(--ss-cursor-edge, #F3F2EE)'

function Box({ children }: { children: ReactNode }) {
  return <svg width={20} height={20} viewBox="0 0 20 20" fill="none" overflow="visible" aria-hidden>{children}</svg>
}

export function MacPointer() {
  return <Box><path d="M3 2v14l4-4 3 6 2-1-3-6h6z" fill={ink} stroke={edge} strokeWidth="1.2" strokeLinejoin="round" /></Box>
}

export function MacIbeam() {
  return (
    <svg width="10" height="16" viewBox="0 0 10 16" fill="none" overflow="visible" aria-hidden>
      <path d="M3 1h4M3 15h4M5 1v14" stroke={edge} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M3 1h4M3 15h4M5 1v14" stroke={ink} strokeWidth="1" strokeLinecap="round" />
    </svg>
  )
}

export function MacCrosshair() {
  return <Box><path d="M10 2v16M2 10h16" stroke={ink} strokeWidth="1.2" /></Box>
}

export function MacPointingHand() {
  return <Box><circle cx="10" cy="10" r="6" fill={ink} stroke={edge} strokeWidth="1.2" /></Box>
}

export function MacOpenHand() {
  return <Box><circle cx="10" cy="10" r="7" fill="none" stroke={ink} strokeWidth="1.6" /></Box>
}

export function MacGrab() {
  return <Box><circle cx="10" cy="10" r="5" fill={ink} stroke={edge} strokeWidth="1.2" /></Box>
}

export function MacWait() {
  return <Box><circle cx="10" cy="10" r="6" fill="none" stroke={ink} strokeWidth="2" strokeDasharray="4 3" /></Box>
}

const arrows = (d: string) => <Box><path d={d} stroke={ink} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></Box>
export const MacResizeNS = () => arrows('M10 3v14M7 6l3-3 3 3M7 14l3 3 3-3')
export const MacResizeEW = () => arrows('M3 10h14M6 7l-3 3 3 3M14 7l3 3-3 3')
export const MacResizeNWSE = () => arrows('M4 4l12 12M4 9V4h5M16 11v5h-5')
export const MacResizeNESW = () => arrows('M16 4L4 16M11 4h5v5M9 16H4v-5')
