'use client'

import { useState } from 'react'
import { BRING, FAQS } from '../lib/data.js'

export function Nav() {
  return (
    <nav>
      <div className="brand"><span className="bolt" aria-hidden="true">⚡</span> ZYPP <b>FOUNDERY</b></div>
    </nav>
  )
}

const TICK = 'BUILD AGAIN.   ⚡   BUILD BIGGER.   ⚡   BUILD WITH ZYPP.   ⚡   '
export function Ticker({ ref }) {
  return <div className="ticker" aria-hidden="true"><div ref={ref}>{TICK}{TICK}</div></div>
}

function FlipTile({ title, front, back }) {
  const [on, setOn] = useState(false)
  return (
    <button type="button" className="tile flip" aria-pressed={on} onClick={() => setOn(!on)}>
      <div className="in2">
        <div className="f"><h3>{title}</h3>{front}<small>TAP TO FLIP ↻</small></div>
        <div className="b"><h3>{title}</h3>{back}</div>
      </div>
    </button>
  )
}

export function Bring() {
  return (
    <section>
      <div className="eyebrow">// WHAT WE BRING</div>
      <h2>Founder to founder.</h2>
      <div className="grid">{BRING.map(([t, f, b]) => <FlipTile key={t} title={t} front={f} back={b} />)}</div>
    </section>
  )
}

export function Faq() {
  return (
    <section>
      <h2>Good questions.</h2>
      {FAQS.map(([q, a]) => <details key={q}><summary>{q}</summary>{a}</details>)}
    </section>
  )
}

export function Footer() {
  return <footer>⚡ ZYPP FOUNDERY · BUILD AGAIN. BUILD BIGGER.</footer>
}
