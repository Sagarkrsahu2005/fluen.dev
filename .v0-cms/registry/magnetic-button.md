---
title: "Magnetic Button"
description: "A responsive button that follows the pointer with a soft magnetic pull."
status: "published"
tags: ["interaction", "button", "hover"]
type: "component"
category: "Buttons"
framework: "React"
dependencies: []
free: true
version: "1.1.0"
license: "MIT"
source: "Fluen original"
original: true
preview: "button"
installCount: 1260
code: |
  'use client'

  import { useRef } from 'react'
  import type { CSSProperties, PointerEvent } from 'react'

  export type MagneticButtonProps = {
    label?: string
    href?: string
    target?: '_self' | '_blank'
    ariaLabel?: string
    disabled?: boolean
    magnetStrength?: number
    backgroundColor?: string
    textColor?: string
    onClick?: () => void
  }

  type MagneticStyle = CSSProperties & {
    '--magnet-x'?: string
    '--magnet-y'?: string
    '--magnet-rotate-x'?: string
    '--magnet-rotate-y'?: string
  }

  export function MagneticButton({
    label = 'Magnetic Button',
    href,
    target = '_self',
    ariaLabel,
    disabled = false,
    magnetStrength = 14,
    backgroundColor = '#c5ee67',
    textColor = '#161714',
    onClick,
  }: MagneticButtonProps) {
    const elementRef = useRef<HTMLElement>(null)

    const handlePointerMove = (event: PointerEvent<HTMLElement>) => {
      if (disabled || event.pointerType === 'touch') return

      const element = elementRef.current
      if (!element) return

      const bounds = element.getBoundingClientRect()
      const offsetX = (event.clientX - bounds.left - bounds.width / 2) / bounds.width
      const offsetY = (event.clientY - bounds.top - bounds.height / 2) / bounds.height
      const x = Math.max(-1, Math.min(1, offsetX))
      const y = Math.max(-1, Math.min(1, offsetY))

      element.style.setProperty('--magnet-x', `${x * magnetStrength}px`)
      element.style.setProperty('--magnet-y', `${y * magnetStrength}px`)
      element.style.setProperty('--magnet-rotate-x', `${-y * 8}deg`)
      element.style.setProperty('--magnet-rotate-y', `${x * 10}deg`)
    }

    const resetPosition = () => {
      const element = elementRef.current
      if (!element) return

      element.style.setProperty('--magnet-x', '0px')
      element.style.setProperty('--magnet-y', '0px')
      element.style.setProperty('--magnet-rotate-x', '0deg')
      element.style.setProperty('--magnet-rotate-y', '0deg')
    }

    const style: MagneticStyle = {
      '--magnet-x': '0px',
      '--magnet-y': '0px',
      '--magnet-rotate-x': '0deg',
      '--magnet-rotate-y': '0deg',
      transform: 'perspective(700px) translate3d(var(--magnet-x), var(--magnet-y), 0) rotateX(var(--magnet-rotate-x)) rotateY(var(--magnet-rotate-y))',
      transition: 'transform 240ms cubic-bezier(0.2, 0.8, 0.2, 1), background-color 180ms ease, color 180ms ease',
      transformStyle: 'preserve-3d',
      perspective: 700,
      width: 'max-content',
      border: 0,
      borderRadius: 6,
      padding: '14px 20px',
      backgroundColor,
      color: textColor,
      fontFamily: 'inherit',
    fontSize: 14,
    fontWeight: 600,
    lineHeight: 1.2,
      cursor: disabled ? 'not-allowed' : 'pointer',
      opacity: disabled ? 0.55 : 1,
      textDecoration: 'none',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      outline: 'auto',
    outlineOffset: 4,
      boxShadow: '0 8px 22px rgba(0, 0, 0, 0.14)',
    }

  const sharedProps = {
    ref: (element: HTMLButtonElement | HTMLAnchorElement | null) => {
      elementRef.current = element
    },
      'aria-label': ariaLabel || label,
      onPointerMove: handlePointerMove,
      onPointerLeave: resetPosition,
      style,
    }

    if (href && !disabled) {
      return (
        <a
          {...sharedProps}
          href={href}
          target={target}
          rel={target === '_blank' ? 'noopener noreferrer' : undefined}
          onClick={onClick}
        >
          {label}
        </a>
      )
    }

    return (
      <button
        {...sharedProps}
        type="button"
        disabled={disabled}
        onClick={onClick}
      >
        {label}
      </button>
    )
  }

  export default MagneticButton
---

A pointer-responsive button with spring-like easing, subtle 3D tilt, and accessible button or link behavior.
