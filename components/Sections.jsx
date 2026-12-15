'use client'

import { useEffect, useRef, useState } from 'react'
import { SECTORS, STOPS } from '../lib/data.js'
import { useSectionProgress } from '../lib/hooks.js'
import { DeliveryScooter, NameText, Scooter } from './Scooter.jsx'
import FounderPass from './FounderPass.jsx'
import { asset } from '../lib/config.js'

const up = s => s.toUpperCase()

export function Hero({ children }) {
  return (
    <section className="hero">
      <div>
        <div className="eyebrow">// CALLING SECOND-TIME FOUNDERS</div>
        <h1>Startup<br />failed?</h1>
        <h2>Founder abhi<br />baaki hai.</h2>
        <div className="stamp">SECOND INNINGS. BIGGER AMBITIONS.</div>
        <p>Built a startup before? Ready to build again? Let's solve the next generation of problems in EV, gig and last-mile tech.</p>
      </div>
      <div className="slot">{children}</div>
    </section>
  )
}

// fleet counter climbs from 32K to 200K and lights up mini scooters while the section is pinned
const N = 60
export function Fleet() {
  const ref = useRef(null)
  const p = useSectionProgress(ref)
  const lit = Math.round(N * (0.16 + 0.84 * p))
  return (
    <section className="dark fleet" id="fleet" ref={ref}>
      <div className="stick">
        <div className="eyebrow">// WHY NOW</div>
        <h2>Scale is<br />our starting point.</h2>
        <div className="numbers">
          <div><span id="count">{Math.round(32 + 168 * p)}K</span><small>{p < 1 ? 'EVs on road → growing' : 'Our next fleet milestone'}</small></div>
          <div className="lime">→</div>
          <div className="lime">200K<small>Our next fleet milestone</small></div>
        </div>
        <p style={{ marginTop: 35, maxWidth: 700 }}>We want to build more than a fleet. We want to create an operating system for India's gig workforce. And we want experienced founders to build it with us.</p>
        <svg id="swarm" viewBox="0 0 1000 150" aria-hidden="true">
          <defs>
            <g id="mini">
              <circle cx="-9" r="5" fill="#a6ff39" /><circle cx="9" r="5" fill="#a6ff39" />
              <path d="M-14-5H5L10-17H16" stroke="#a6ff39" strokeWidth="4" fill="none" />
            </g>
          </defs>
          {Array.from({ length: N }, (_, i) => (
            <use key={i} href="#mini" x={30 + (i % 15) * 64 + (((i / 15) | 0) % 2) * 30} y={25 + ((i / 15) | 0) * 34} style={{ opacity: i < lit ? 1 : 0.15 }} />
          ))}
        </svg>
      </div>
    </section>
  )
}

// tap up to three problems; they go into the application and onto the pass
export function Problems({ picks, setPicks }) {
  const [full, setFull] = useState(false)
  const toggle = n => {
    if (picks.includes(n)) { setFull(false); setPicks(picks.filter(x => x !== n)) }
    else if (picks.length === 3) setFull(true)
    else { setFull(false); setPicks([...picks, n]) }
  }
  return (
    <section>
      <div className="eyebrow">// THE OPPORTUNITY</div>
      <h2>Problems worth<br />building for.</h2>
      <p className="eyebrow">// TAP UP TO 3 TO CHARGE THEM. THEY GO STRAIGHT INTO YOUR APPLICATION.</p>
      <div className="grid cells">
        {SECTORS.map(([icon, n]) => (
          <button key={n} type="button" className="cell tile" aria-pressed={picks.includes(n)} onClick={() => toggle(n)}>
            <span aria-hidden="true">{icon}</span><strong>{n}</strong><em>⚡ CHARGED</em>
          </button>
        ))}
      </div>
      <p className="picks" aria-live="polite">
        {full ? '// THREE IS THE LIMIT. TAP ONE TO SWAP IT OUT.' : picks.length ? '// IN YOUR APPLICATION: ' + up(picks.join(' · ')) : ''}
      </p>
      <p style={{ marginTop: 22 }}>These are starting points, not application categories. Bring us the problem we haven't thought of yet.</p>
    </section>
  )
}

// Akash's video: shows "coming soon" until public/akash-reel.mp4 exists
export function Note() {
  const [mode, setMode] = useState('idle') // idle | on | soon
  const video = useRef(null)
  const source = useRef(null)
  useEffect(() => {
    const s = source.current, f = () => setMode('soon')
    s.addEventListener('error', f)
    return () => s.removeEventListener('error', f)
  }, [])
  const play = () => video.current.play().then(() => setMode('on')).catch(() => setMode('soon'))
  return (
    <section className="dark split">
      <div>
        <div className="eyebrow">// A NOTE FROM AKASH</div>
        <h2>Not starting<br />from <span className="lime">zero.</span></h2>
        <p>You bring the lessons, the hunger and the vision. We bring an operating ecosystem, distribution and the possibility of capital and co-building.</p>
        <p>Whether your last startup shut down or you're building one today, let's explore what we can do together.</p>
        <strong>Akash Gupta · Founder &amp; CEO, Zypp Electric</strong>
      </div>
      <figure className={'reel' + (mode === 'on' ? ' on' : '')}>
        <div className="frame">
        <video ref={video} className="portrait" playsInline preload="none" poster={asset('/akash-reel.jpg')} controls={mode === 'on'} aria-label="A note from Akash Gupta">
          <source ref={source} src={asset('/akash-reel.mp4')} type="video/mp4" />
        </video>
        <button type="button" className="play" onClick={play} disabled={mode === 'soon'} aria-label="Play the video">
          {mode === 'soon' ? 'COMING SOON' : '▶ PLAY'}
        </button>
        </div>
        <figcaption className="eyebrow">{mode === 'soon' ? '// VIDEO COMING SOON' : '// MESSAGE FROM AKASH · 0:36'}</figcaption>
      </figure>
    </section>
  )
}

// four stops: the rider moves along the road while the section is pinned
const XS = [110, 370, 630, 890]
function Rider({ x, name }) {
  return (
    <g transform={`translate(${x} 180)`}>
      <path d="M-200-70H-150M-225-45H-160M-195-20H-150" stroke="#a6ff39" strokeWidth="5" strokeLinecap="round" />
      <path d="M92-96L300-140V-40Z" fill="#a6ff39" opacity=".16" />
      <rect x="-140" y="-126" width="84" height="60" fill="#a6ff39" stroke="#f3f1e8" strokeWidth="4" />
      <NameText name={name} w={74} x="-98" y="-89" />
      <path d="M-38-58L-26-112L32-98" stroke="#f3f1e8" strokeWidth="15" fill="none" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="-22" cy="-132" r="18" fill="#a6ff39" stroke="#f3f1e8" strokeWidth="4" />
      <path d="M-16-136H-4" stroke="#111" strokeWidth="5" />
      <path d="M-98-20Q-98-56-60-56H-4L6-20Z" fill="#f3f1e8" stroke="#a6ff39" strokeWidth="4" strokeLinejoin="round" />
      <path d="M-62-60H-8" stroke="#a6ff39" strokeWidth="10" strokeLinecap="round" />
      <path d="M6-20H44L66-96" stroke="#f3f1e8" strokeWidth="8" fill="none" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M56-98H82" stroke="#f3f1e8" strokeWidth="8" strokeLinecap="round" />
      <circle cx="84" cy="-96" r="6" fill="#a6ff39" />
      {[-70, 58].map(w => (
        <g key={w} transform={`translate(${w} 0)`}>
          <circle r="20" fill="#111" stroke="#f3f1e8" strokeWidth="5" />
          <path d="M-12 0H12M0-12V12" stroke="#a6ff39" strokeWidth="4" transform={`rotate(${x * 2})`} />
          <circle r="4" fill="#a6ff39" />
        </g>
      ))}
    </g>
  )
}
export function Road({ name }) {
  const ref = useRef(null)
  const p = useSectionProgress(ref)
  const x = 30 + p * 900
  const k = Math.min(3, Math.max(0, XS.findLastIndex(v => x + 60 >= v)))
  const [narrow, setNarrow] = useState(false) // phones: the camera follows the rider
  useEffect(() => {
    const f = () => setNarrow(innerWidth < 700)
    f(); addEventListener('resize', f)
    return () => removeEventListener('resize', f)
  }, [])
  return (
    <section className="road" id="road" ref={ref} aria-label="What happens after you apply">
      <div className="stick">
        <div>
          <div className="eyebrow lime">// THE ROAD AHEAD</div>
          <h2>Four stops.<br /><span className="lime">One ride.</span></h2>
        </div>
        <svg id="way" viewBox={narrow ? `${Math.min(640, Math.max(0, x - 170))} 20 380 240` : '0 0 1000 260'} preserveAspectRatio="xMidYMax meet" aria-hidden="true">
          <rect x="-500" y="200" width="2000" height="60" fill="#222" />
          <line x1="-500" y1="230" x2="1500" y2="230" stroke="#a6ff39" strokeWidth="4" strokeDasharray="30 24" />
          {XS.map((px, i) => (
            <g key={px}>
              <rect x={px - 3} y="90" width="6" height="110" fill="#f3f1e8" />
              <rect x={px - 95} y="52" width="190" height="44" fill={i <= k ? '#a6ff39' : '#111'} stroke="#f3f1e8" strokeWidth="3" />
              <text x={px} y="82" textAnchor="middle" style={{ fontFamily: 'var(--f-display), Impact, sans-serif' }} fontSize="19" fill={i <= k ? '#111' : '#f3f1e8'}>
                {String(i + 1).padStart(2, '0')} {up(STOPS[i][0]).split(' ')[0]}
              </text>
            </g>
          ))}
          <Rider x={x} name={name} />
        </svg>
        <div className="stop" aria-live="polite">
          <div key={k} className="stopin">
          <b>{String(k + 1).padStart(2, '0')} / {STOPS[k][0]}</b>
          <p style={{ margin: '6px 0 0' }}>{STOPS[k][1]}</p>
          </div>
        </div>
      </div>
    </section>
  )
}

// founder pass + paint your startup name on the scooter; the battery shows the application charge
export function Story({ nm, setNm, values, picks, pct }) {
  return (
    <section id="apply" style={{ background: '#a6ff39' }}>
      <div className="split" style={{ alignItems: 'start' }}>
        <div>
          <div className="eyebrow">// YOUR SECOND INNINGS</div>
          <h2>Your story,<br />your pass.</h2>
          <p>No perfect pitch required. Tell us what you built, what you learned and what you want to build next.</p>
          <h3>90 seconds. Your vision.</h3>
          <p>Introduce yourself, explain your previous venture and traction, then tell us what you'd build with Zypp and why you're the right founder.</p>
          <FounderPass name={values.name || ''} city={values.city || ''} next={nm || (values.idea || '').slice(0, 40)} picks={picks} pct={pct} />
        </div>
        <div className="paintbox">
          <div className="eyebrow">// NAME YOUR NEXT STARTUP</div>
          <div className="rig">
            <div className="batt" aria-hidden="true"><i><b style={{ width: Math.max(12, pct) + '%' }} /></i><span>{pct}% CHARGED</span></div>
            <svg id="ride" viewBox="-120 -125 220 150" role="img" aria-label="A scooter carrying your startup's name">
              <Scooter name={nm} className="sc" style={{ transform: `translateX(${pct * 0.5}px)` }} />
              <rect x="-120" y="19" width="240" height="6" fill="#111" />
            </svg>
            <div className="plate">
              <input value={nm} onChange={e => setNm(e.target.value)} maxLength={22} autoComplete="off" aria-label="Name your next startup" placeholder="Startup name" />
              <span>PAINT IT ON</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

// hold to ride: speed builds while held, the ticker and the scooter go with it
export function Throttle({ name, tickerRef }) {
  const [speed, setSpeed] = useState(0)
  const [spin, setSpin] = useState(0)
  const st = useRef({ speed: 0, held: false, raf: 0 })
  const lane = useRef(null)
  const van = useRef(null)
  useEffect(() => () => cancelAnimationFrame(st.current.raf), [])
  const loop = () => {
    const s = st.current
    s.speed = Math.max(0, Math.min(100, s.speed + (s.held ? 2.2 : -3)))
    setSpeed(s.speed)
    setSpin(a => (a + s.speed * 0.6) % 360)
    if (tickerRef.current) tickerRef.current.style.animationDuration = 22 - s.speed * 0.18 + 's'
    s.raf = s.speed > 0 || s.held ? requestAnimationFrame(loop) : 0
  }
  const hold = v => { st.current.held = v; if (!st.current.raf) st.current.raf = requestAnimationFrame(loop) }
  const key = v => e => { if ((e.key === ' ' || e.key === 'Enter') && !e.repeat) { e.preventDefault(); hold(v) } }
  // travel = lane width minus the scooter and the same gap on both sides, so it stops at the right edge
  const w = lane.current && van.current ? lane.current.clientWidth - van.current.getBoundingClientRect().width - 2 * innerWidth * 0.04 : 0 // 0.04 = the 4vw left gap in .lane svg
  return (
    <section className="throttle">
      <div className="eyebrow lime">// ONE LAST THING</div>
      <h2>Ready to<br /><span className="lime">ride again?</span></h2>
      <div id="kmh">{Math.round(speed)}<small> KM/H</small></div>
      <button type="button" id="hold" onPointerDown={e => { e.preventDefault(); hold(true) }}
        onPointerUp={() => hold(false)} onPointerLeave={() => hold(false)} onPointerCancel={() => hold(false)}
        onKeyDown={key(true)} onKeyUp={key(false)} onContextMenu={e => e.preventDefault()}>HOLD TO RIDE ⚡</button>
      <p className="said" role="status">
        {speed >= 100 ? "THAT'S THE SPIRIT. NOW TELL US YOUR STORY ↑" : speed > 0 && st.current.held ? 'KEEP HOLDING…' : ''}
      </p>
      <div className="lane" ref={lane}>
        <svg viewBox="-250 -175 380 210" id="van" ref={van} role="img" aria-label="An electric delivery scooter carrying your startup" style={{ transform: `translateX(${(speed / 100) * Math.max(0, w)}px)` }}>
          <DeliveryScooter name={name} speed={speed} spin={spin} />
        </svg>
      </div>
    </section>
  )
}
