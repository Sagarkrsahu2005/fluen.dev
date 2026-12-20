'use client'

import { useId, useRef, type InputHTMLAttributes, type PointerEvent } from 'react'

// Focus input. A labelled text field whose underline grows from the point you clicked,
// or from the start edge when you tab in. React 19, plain CSS, no other dependencies.
// MIT, see focus-input.LICENSE.

const css = `
.fluen-focus-input {
  --fluen-focus-fg: #F3F2EE;
  --fluen-focus-label: #B5B6AE;
  --fluen-focus-line: #4a4b43;
  --fluen-focus-accent: #BEF264;
  --fluen-focus-placeholder: #8D8E86;
  --fluen-focus-enter-duration: 220ms;
  --fluen-focus-exit-duration: 150ms;
  --fluen-focus-ease: cubic-bezier(0.23, 1, 0.32, 1);

  display: grid;
  gap: 8px;
  color: var(--fluen-focus-fg);
}
.fluen-focus-input label {
  color: var(--fluen-focus-label);
  font-size: 13px;
}
/* The label brightens while the field has focus. Instant: only the underline moves. */
.fluen-focus-input:focus-within label { color: var(--fluen-focus-fg); }
.fluen-focus-input-field {
  position: relative;
  border-bottom: 1px solid var(--fluen-focus-line);
}
.fluen-focus-input input {
  width: 100%;
  min-height: 44px;
  padding: 0;
  border: 0;
  border-radius: 0;
  outline: none;
  background: transparent;
  color: inherit;
  font: inherit;
  /* 16px stops iOS Safari from zooming the page on focus. */
  font-size: 16px;
}
.fluen-focus-input input::placeholder { color: var(--fluen-focus-placeholder); opacity: 1; }
.fluen-focus-input-line {
  position: absolute;
  inset: auto 0 -1px;
  height: 2px;
  background: var(--fluen-focus-accent);
  /* Starts at a fifth of the width and transparent, never from nothing. */
  scale: 0.2 1;
  opacity: 0;
  transform-origin: var(--fluen-focus-origin, left) center;
  transition:
    scale var(--fluen-focus-exit-duration) var(--fluen-focus-ease),
    opacity var(--fluen-focus-exit-duration) var(--fluen-focus-ease);
  pointer-events: none;
}
.fluen-focus-input-field:focus-within .fluen-focus-input-line {
  scale: 1 1;
  opacity: 1;
  transition-duration: var(--fluen-focus-enter-duration);
}
@media (prefers-reduced-motion: reduce) {
  .fluen-focus-input-line {
    scale: 1 1;
    opacity: 0;
    transition: opacity var(--fluen-focus-exit-duration) var(--fluen-focus-ease);
  }
  .fluen-focus-input-field:focus-within .fluen-focus-input-line { opacity: 1; }
}
`

export type FocusInputProps = InputHTMLAttributes<HTMLInputElement> & {
  /** Visible label above the field. */
  label: string
}

export function FocusInput({ label, id, className, onPointerDown, onFocus, onBlur, ...props }: FocusInputProps) {
  const autoId = useId()
  const inputId = id ?? autoId
  const lineRef = useRef<HTMLSpanElement>(null)
  const pointer = useRef(false)

  const setOrigin = (value: string) => lineRef.current?.style.setProperty('--fluen-focus-origin', value)

  const handlePointerDown = (event: PointerEvent<HTMLInputElement>) => {
    pointer.current = true
    const rect = event.currentTarget.getBoundingClientRect()
    setOrigin(`${Math.round(event.clientX - rect.left)}px`)
    onPointerDown?.(event)
  }

  return (
    <>
      <style href="fluen-focus-input" precedence="default">{css}</style>
      <div className={className ? `fluen-focus-input ${className}` : 'fluen-focus-input'}>
        <label htmlFor={inputId}>{label}</label>
        <div className="fluen-focus-input-field">
          <input
            id={inputId}
            onPointerDown={handlePointerDown}
            onFocus={(event) => {
              // Keyboard focus grows from the start edge (right in right-to-left text).
              if (!pointer.current) setOrigin(getComputedStyle(event.currentTarget).direction === 'rtl' ? 'right' : 'left')
              onFocus?.(event)
            }}
            onBlur={(event) => {
              pointer.current = false
              onBlur?.(event)
            }}
            {...props}
          />
          <span ref={lineRef} className="fluen-focus-input-line" aria-hidden="true" />
        </div>
      </div>
    </>
  )
}
