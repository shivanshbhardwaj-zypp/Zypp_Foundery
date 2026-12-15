'use client'

import { useEffect, useRef } from 'react'

const W = 1040, H = 640
const up = s => s.toUpperCase()
function wrap(c, s, x, y, w, lh, max) {
  let line = '', n = 0
  for (const word of s.split(' ')) {
    const t = line ? line + ' ' + word : word
    if (c.measureText(t).width > w && line) {
      c.fillText(line, x, y + n * lh); line = word
      if (++n >= max - 1) break
    } else line = t
  }
  c.fillText(line, x, y + n * lh)
}

// the founder pass is a canvas so it can be saved as a PNG
export default function FounderPass({ name, city, next, picks, pct }) {
  const ref = useRef(null)

  useEffect(() => {
    let live = true
    const draw = () => {
      if (!live) return
      const css = getComputedStyle(document.documentElement)
      const D = (css.getPropertyValue('--f-display').trim() || 'Impact') + ', Impact, sans-serif'
      const M = (css.getPropertyValue('--f-mono').trim() || 'monospace') + ', monospace'
      const c = ref.current.getContext('2d')
      c.textAlign = 'left'
      c.fillStyle = '#a6ff39'; c.fillRect(0, 0, W, H)
      c.fillStyle = '#111'; c.fillRect(0, 0, W, 90)
      c.fillStyle = '#a6ff39'; c.font = `bold 26px ${M}`; c.fillText('⚡ ZYPP FOUNDERY · FOUNDER PASS', 36, 56)
      c.fillStyle = '#111'; c.font = `400 96px ${D}`
      wrap(c, up(name.trim() || 'YOUR NAME'), 36, 200, W - 72, 92, 2)
      c.font = `bold 22px ${M}`; c.fillText('NEXT BUILD', 36, 340); c.fillText('CITY', 640, 340)
      c.font = `400 40px ${D}`
      wrap(c, up(next.trim() || 'TO BE DECIDED'), 36, 388, 560, 44, 2)
      c.fillText(up(city.trim() || '—'), 640, 388)
      c.font = `bold 22px ${M}`; c.fillText('CHARGING', 36, 480)
      c.font = 'bold 24px Arial'; wrap(c, picks.join(' · ') || 'Pick problems above', 36, 516, W - 72, 30, 1)
      c.fillRect(36, 560, W - 72, 40)
      c.fillStyle = '#a6ff39'; c.fillRect(42, 566, ((W - 84) * pct) / 100, 28)
      c.fillStyle = '#111'; c.font = `bold 20px ${M}`; c.textAlign = 'right'; c.fillText(pct + '% CHARGED', W - 36, 548)
      c.save(); c.translate(800, 230); c.rotate(-0.12)
      c.fillRect(-130, -34, 270, 62); c.fillStyle = '#a6ff39'; c.font = `bold 22px ${M}`; c.textAlign = 'center'
      c.fillText('SECOND INNINGS', 5, 6); c.restore()
    }
    draw()
    document.fonts?.ready.then(draw)
    return () => { live = false }
  }, [name, city, next, picks, pct])

  const save = () => ref.current.toBlob(b => {
    const a = document.createElement('a')
    a.href = URL.createObjectURL(b); a.download = 'zypp-foundery-pass.png'; a.click()
    setTimeout(() => URL.revokeObjectURL(a.href), 9000)
  })

  return (
    <div className="pass">
      <div className="eyebrow">// YOUR FOUNDER PASS. FILLS IN AS YOU TYPE.</div>
      <canvas id="passc" ref={ref} width={W} height={H} role="img" aria-label={`Founder pass for ${name || 'you'}`} />
      <button type="button" id="save" onClick={save}>DOWNLOAD MY PASS ↓</button>
    </div>
  )
}
