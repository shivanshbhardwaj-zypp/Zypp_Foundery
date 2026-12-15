import { useEffect, useState } from 'react'

// 0 → 1 while a tall "pinned" section scrolls past the viewport
export function useSectionProgress(ref) {
  const [p, setP] = useState(0)
  useEffect(() => {
    let q = 0
    const f = () => {
      q = 0
      const el = ref.current
      if (!el) return
      const b = el.getBoundingClientRect()
      setP(Math.min(1, Math.max(0, -b.top / Math.max(1, b.height - innerHeight))))
    }
    const on = () => { q ||= requestAnimationFrame(f) }
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    f()
    return () => { removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(q) }
  }, [ref])
  return p
}

// page-wide scroll story: top progress bar, items rising in, sections wiping up, headings drifting.
// It only adds classes/attributes React never renders itself, so re-renders don't undo them.
export function useScrollFx(progRef) {
  useEffect(() => {
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const io = new IntersectionObserver(es => es.forEach(x => {
      if (x.isIntersecting) { x.target.setAttribute('data-in', ''); io.unobserve(x.target) }
    }), { threshold: 0.15 })
    const plain = 'section:not(.hero):not(.fleet):not(.road)'
    document.querySelectorAll(`${plain} h2, ${plain} p, .tile, #application, .pass, details, .numbers`)
      .forEach(e => { e.classList.add('rv'); io.observe(e) })
    document.querySelectorAll('section').forEach(s => s.querySelectorAll('.rv').forEach((e, i) => e.style.setProperty('--i', i % 8)))

    const secs = calm ? [] : [...document.querySelectorAll('main>section')]
      .filter(s => !s.matches('.hero,.fleet,.road') && s.getBoundingClientRect().top > innerHeight)
    secs.forEach(s => s.classList.add('sx'))
    const hs = calm ? [] : [...document.querySelectorAll('section h2')].filter(h => !h.closest('.fleet,.road,.throttle')) // centred headings would slide off-screen
    hs.forEach(h => h.classList.add('drift'))

    let q = 0
    const f = () => {
      q = 0
      const d = document.documentElement
      if (progRef.current) progRef.current.style.transform = `scaleX(${scrollY / (d.scrollHeight - innerHeight) || 0})`
      secs.forEach(s => { if (s.getBoundingClientRect().top < innerHeight * 0.92) s.setAttribute('data-shown', '') })
      hs.forEach(h => {
        const b = h.getBoundingClientRect()
        if (b.bottom < 0 || b.top > innerHeight) return
        h.style.transform = `translateX(${(((b.top + b.height / 2 - innerHeight / 2) / innerHeight) * -3).toFixed(2)}vw)`
      })
    }
    const on = () => { q ||= requestAnimationFrame(f) }
    addEventListener('scroll', on, { passive: true })
    addEventListener('resize', on)
    f()
    return () => { io.disconnect(); removeEventListener('scroll', on); removeEventListener('resize', on); cancelAnimationFrame(q) }
  }, [progRef])
}
