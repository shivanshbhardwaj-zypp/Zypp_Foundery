'use client'

import { useRef, useState } from 'react'
import { STEPS, FIELDS } from '../lib/data.js'
import { sendApplication } from '../lib/submit.js'

const pad = i => String(i + 1).padStart(2, '0')
const LAST = STEPS.length - 1

function Field({ f, value, onChange }) {
  const p = {
    id: f.id, name: f.id, value, onChange, required: f.required, maxLength: f.max,
    autoComplete: f.auto, placeholder: f.placeholder,
  }
  return (
    <div className={'f' + (f.area || f.wide ? ' wide' : '')}>
      <label htmlFor={f.id}>{f.label}{f.required ? ' *' : ''}</label>
      {f.area
        ? <textarea {...p} />
        : <input type={f.type || 'text'} pattern={f.type === 'url' ? 'https?://\\S+' : f.type === 'email' ? '[^\\s@]+@[^\\s@]+\\.[^\\s@]+' : undefined}
            title={f.type === 'url' ? 'A link starting with https://' : f.type === 'email' ? 'An email like name@company.com' : undefined} {...p} />}
    </div>
  )
}

// four-step application: one fieldset at a time, each checked before moving on
export default function ApplicationForm({ values, setValues, picks, pct }) {
  const [step, setStep] = useState(0)
  const [reach, setReach] = useState(0)
  const [state, setState] = useState('idle') // idle | sending | sent
  const [status, setStatus] = useState('')
  const formRef = useRef(null)
  const hpRef = useRef(null)
  const sets = useRef([])

  const change = e => {
    const { name, value, type, checked } = e.target
    setValues(v => ({ ...v, [name]: type === 'checkbox' ? checked : value }))
  }
  const firstBad = i => [...sets.current[i].elements].find(x => !x.checkValidity())
  const go = (n, report) => {
    setStep(n)
    setReach(r => Math.max(r, n))
    // after React shows the step: focus it, keep the form in view, show the browser's error bubble
    requestAnimationFrame(() => {
      const f = formRef.current
      if (f.getBoundingClientRect().top < 0) f.scrollIntoView({ block: 'start' })
      if (report) report.reportValidity()
      else sets.current[n]?.querySelector('input,textarea')?.focus({ preventScroll: true })
    })
  }
  const next = () => { const bad = firstBad(step); bad ? bad.reportValidity() : go(step + 1) }
  const tab = i => {
    if (i > step) { const bad = firstBad(step); if (bad) return bad.reportValidity() }
    go(i)
  }

  async function submit(e) {
    e.preventDefault()
    if (state !== 'idle') return
    for (let i = 0; i < STEPS.length; i++) {
      const bad = firstBad(i)
      if (bad) return go(i, bad)
    }
    const consent = formRef.current.elements.consent
    if (!consent.checked) return consent.reportValidity()

    const data = Object.fromEntries(FIELDS.map(f => [f.id, (values[f.id] || '').trim()]))
    Object.assign(data, { areas: picks.join(', '), consent: 'yes', website: hpRef.current.value })
    setState('sending'); setStatus('Sending your application…')
    try {
      await sendApplication(data)
      setState('sent'); setStatus('Application received. Thank you, we will be in touch.')
      setValues({})
    } catch (err) {
      setState('idle'); setStatus(err.message)
    }
  }

  return (
    <form id="application" ref={formRef} noValidate onSubmit={submit} aria-label="Founder application">
      <div className="meter"><span>APPLICATION CHARGE</span><span>{pct}%</span></div>
      <div className="mbar"><b style={{ width: pct + '%' }} /></div>

      {/* honeypot: hidden from people, bots fill it and the sheet script drops them */}
      <div className="hp" aria-hidden="true">
        <label htmlFor="website">Leave this empty</label>
        <input id="website" name="website" tabIndex={-1} autoComplete="off" ref={hpRef} />
      </div>

      <ol className="tabs">
        {STEPS.map((s, i) => (
          <li key={s.title}>
            <button type="button" disabled={i > reach} className={i < step ? 'done' : undefined}
              aria-current={i === step ? 'step' : undefined} onClick={() => tab(i)}>
              {pad(i)} · {s.title}
            </button>
          </li>
        ))}
      </ol>

      {STEPS.map((s, i) => (
        <fieldset key={s.title} ref={el => { sets.current[i] = el }} hidden={i !== step}>
          <legend>{pad(i)} / {s.title}</legend>
          {s.fields.map(f => <Field key={f.id} f={f} value={values[f.id] || ''} onChange={change} />)}
          {s.note && <small>{s.note}</small>}
        </fieldset>
      ))}

      <div className="nav2">
        <button type="button" className="back" style={{ visibility: step ? 'visible' : 'hidden' }} onClick={() => go(step - 1)}>← BACK</button>
        {step < LAST && <button type="button" className="next" onClick={next}>NEXT →</button>}
      </div>

      <div className="last" hidden={step !== LAST}>
        <label>
          <input type="checkbox" name="consent" required checked={!!values.consent} onChange={change} />
          {' '}I agree to be contacted about this application.
        </label>
        <button type="submit" disabled={state !== 'idle'}>
          {state === 'sent' ? 'SENT ✓' : state === 'sending' ? 'SENDING…' : 'SUBMIT APPLICATION ↗'}
        </button>
        <p id="status" role="status">{status}</p>
      </div>
    </form>
  )
}
