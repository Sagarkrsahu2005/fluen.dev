import Link from 'next/link'

type FluenMarkProps = {
  className?: string
}

export function FluenMark({ className }: FluenMarkProps) {
  return (
    <svg
      className={className}
      viewBox="12 12 140 184"
      fill="none"
      stroke="currentColor"
      strokeWidth="8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M24 184V88A64 64 0 0 1 88 24H140" />
      <path d="M40 184V88A48 48 0 0 1 88 40H140" />
      <path d="M56 184V88A32 32 0 0 1 88 56H140" />
      <path d="M72 184V88A16 16 0 0 1 88 72H140" />
      <path d="M56 148V136A32 32 0 0 1 88 104H116" />
      <path d="M72 148V136A16 16 0 0 1 88 120H116" />
    </svg>
  )
}

export function FluenLogo({ size = 28 }: { size?: 22 | 28 }) {
  return (
    <Link className={`fluen-logo${size === 22 ? ' fluen-logo--small' : ''}`} href="/" aria-label="Fluen home">
      <FluenMark className="fluen-mark" />
      <span>fluen.</span>
    </Link>
  )
}
