'use client'

import { useLayoutEffect, useRef } from 'react'

// startup name painted on a scooter box; long names are squeezed to fit the box
export function NameText({ name, w = 70, ...rest }) {
  const ref = useRef(null)
  const v = name.trim().toUpperCase() || 'YOUR STARTUP'
  useLayoutEffect(() => {
    const t = ref.current
    t.removeAttribute('textLength'); t.removeAttribute('lengthAdjust')
    try {
      if (t.getComputedTextLength() > w) { t.setAttribute('textLength', w); t.setAttribute('lengthAdjust', 'spacingAndGlyphs') }
    } catch { /* not rendered yet (display:none): keep natural width */ }
  }, [v, w])
  return <text ref={ref} textAnchor="middle" style={{ fontFamily: 'var(--f-display), Impact, sans-serif' }} fontSize={v.length > 13 ? 13 : 17} fill="#111" {...rest}>{v}</text>
}

// the black-and-cream delivery scooter used on lime backgrounds
export function Scooter({ name, className, style }) {
  return (
    <g className={className} style={style}>
      <rect x="-104" y="-112" width="78" height="52" fill="#fff" stroke="#111" strokeWidth="4" />
      <NameText name={name} x="-65" y="-80" />
      <path d="M-98-20Q-98-56-60-56H-4L6-20Z" fill="#f3f1e8" stroke="#111" strokeWidth="4" strokeLinejoin="round" />
      <path d="M-60-60H-8" stroke="#111" strokeWidth="10" strokeLinecap="round" />
      <path d="M6-20H44L66-96" stroke="#111" strokeWidth="8" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M56-98H82" stroke="#111" strokeWidth="8" strokeLinecap="round" />
      {[-70, 58].map(x => (
        <g key={x}><circle cx={x} cy="0" r="19" fill="#111" /><circle cx={x} cy="0" r="7" fill="#f3f1e8" /></g>
      ))}
    </g>
  )
}

// EV delivery scooter for dark backgrounds: rider, Zypp delivery box, battery badge, headlight.
// spin turns the wheels, speed (0–100) brings in the speed lines and headlight beam.
export function DeliveryScooter({ name, spin = 0, speed = 0 }) {
  const go = Math.min(1, speed / 40)
  return (
    <g>
      {/* road shadow */}
      <ellipse cx="0" cy="26" rx="120" ry="6" fill="#000" opacity=".5" />
      {/* speed lines + headlight beam grow with speed */}
      <g opacity={go} stroke="#a6ff39" strokeWidth="5" strokeLinecap="round">
        <path d="M-215-95H-165M-240-62H-170M-205-30H-160" />
      </g>
      <path d="M118-60L330-100V0Z" fill="#a6ff39" opacity={0.08 + 0.18 * go} />

      {/* delivery box with the startup name and a parcel icon */}
      <rect x="-142" y="-122" width="98" height="72" rx="4" fill="#a6ff39" stroke="#f3f1e8" strokeWidth="4" />
      <path d="M-142-104H-44" stroke="#111" strokeWidth="3" />
      <text x="-93" y="-109" textAnchor="middle" fontFamily="monospace" fontWeight="bold" fontSize="9" fill="#111">⚡ ZYPP DELIVERY</text>
      <NameText name={name} w={86} x="-93" y="-74" />
      <path d="M-104-63h22v-9h-22zM-93-72v9" stroke="#111" strokeWidth="2.5" fill="none" />
      <rect x="-40" y="-60" width="14" height="10" fill="#f3f1e8" />

      {/* rider: back, arm to the bar, helmet with visor */}
      <path d="M-30-58L-14-118" stroke="#f3f1e8" strokeWidth="18" strokeLinecap="round" />
      <path d="M-14-110L40-96L58-104" stroke="#f3f1e8" strokeWidth="11" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-26-58L20-56L28-22" stroke="#cfcab8" strokeWidth="14" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="-8" cy="-142" r="21" fill="#a6ff39" stroke="#f3f1e8" strokeWidth="4" />
      <path d="M-2-148H14" stroke="#111" strokeWidth="7" strokeLinecap="round" />

      {/* body, footboard, battery badge */}
      <path d="M-118-18Q-118-58-74-58H-6L8-18Z" fill="#f3f1e8" stroke="#a6ff39" strokeWidth="4" strokeLinejoin="round" />
      <path d="M8-18H62" stroke="#f3f1e8" strokeWidth="9" strokeLinecap="round" />
      <rect x="-88" y="-46" width="40" height="18" rx="3" fill="#111" />
      <path d="M-70-43l-6 8h6l-4 8 10-11h-6l4-5z" fill="#a6ff39" />

      {/* front fork, handlebar, headlight */}
      <path d="M62-18L88-112" stroke="#f3f1e8" strokeWidth="9" strokeLinecap="round" />
      <path d="M74-114H104" stroke="#f3f1e8" strokeWidth="9" strokeLinecap="round" />
      <path d="M90-86h22v16H94z" fill="#f3f1e8" />
      <circle cx="112" cy="-78" r="7" fill="#a6ff39" />

      {/* wheels with turning spokes */}
      {[-86, 80].map(x => (
        <g key={x} transform={`translate(${x} 0)`}>
          <circle r="25" fill="#111" stroke="#f3f1e8" strokeWidth="6" />
          <g transform={`rotate(${spin})`} stroke="#a6ff39" strokeWidth="4">
            <path d="M-15 0H15M0-15V15" />
          </g>
          <circle r="5" fill="#a6ff39" />
        </g>
      ))}
    </g>
  )
}
