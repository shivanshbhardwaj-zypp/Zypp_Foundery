'use client'

import { useEffect, useRef, useState } from 'react'
import { FIELDS, fieldOk } from '../lib/data.js'
import { useScrollFx } from '../lib/hooks.js'
import { Nav, Ticker, Bring, Faq, Footer } from './Basics.jsx'
import { Hero, Fleet, Problems, Note, Road, Story, Throttle } from './Sections.jsx'
import ApplicationForm from './ApplicationForm.jsx'

const REQUIRED = FIELDS.filter(f => f.required)

export default function App() {
  const [values, setValues] = useState({}) // form answers, shared with the founder pass
  const [picks, setPicks] = useState([])   // up to 3 problem areas
  const [nm, setNm] = useState('')         // startup name painted on the scooters
  const progRef = useRef(null)
  const tickerRef = useRef(null)
  useEffect(() => { document.documentElement.classList.add('js') }, []) // reveal animations only when JS runs
  useScrollFx(progRef)

  // consent counts as one more step to 100%
  const pct = Math.round((100 * (REQUIRED.filter(f => fieldOk(f, values[f.id])).length + (values.consent ? 1 : 0))) / (REQUIRED.length + 1))

  return (
    <>
      <div id="prog" ref={progRef} aria-hidden="true" />
      <Nav />
      <main>
        <Hero><ApplicationForm values={values} setValues={setValues} picks={picks} pct={pct} /></Hero>
        <Ticker ref={tickerRef} />
        <Fleet />
        <Problems picks={picks} setPicks={setPicks} />
        <Note />
        <Bring />
        <Road name={nm} />
        <Story nm={nm} setNm={setNm} values={values} picks={picks} pct={pct} />
        <Faq />
        <Throttle name={nm} tickerRef={tickerRef} />
      </main>
      <Footer />
    </>
  )
}
