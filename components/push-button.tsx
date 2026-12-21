import Link from 'next/link'
import type { ReactNode } from 'react'
import './push-button.css'

// Fluen's push button. A face that sits on a darker base, like a physical key: it rises 1px under a
// fine pointer and presses down onto the base when clicked. Transform only, ease-out, and still under
// reduced motion (the press then darkens instead of moving). Renders a Next link when given href.
// Styles: push-button.css.

type Props = { href: string; variant?: 'primary' | 'secondary'; icon?: ReactNode; children: ReactNode }

export function PushButton({ href, variant = 'primary', icon, children }: Props) {
  return (
    <Link href={href} className={`push-button is-${variant}`}>
      <span className="push-button-face">
        <span>{children}</span>
        {icon && <span className="push-button-icon" aria-hidden="true">{icon}</span>}
      </span>
    </Link>
  )
}
