/* Design 2: a sealed letter in the dark, then one full-screen scene for each function */
import { useState } from 'react'
import '@fontsource/amita/400.css'
import '@fontsource/amita/700.css'
import '@fontsource/tiro-devanagari-hindi'
import './envelope.css'
import { couple, envelopeWords as t, events, words, type Lang } from '../details'
import { EventDoodle } from '../components/Doodles'
import { CUSP } from '../components/Motifs'
import { Countdown, Directions, Rsvp, useScrollLock, Wishes } from '../components/Sections'

function Monogram({ lang }: { lang: Lang }) {
  return (
    <div className="monogram">
      <svg viewBox="0 0 200 200" aria-hidden="true">
        <circle cx="100" cy="100" r="84" fill="none" stroke="currentColor" strokeWidth="1.5" />
        {Array.from({ length: 24 }, (_, i) => (
          <path key={i} d="M100 4q9 12 0 24-9-12 0-24z" transform={`rotate(${i * 15} 100 100)`} fill="none" stroke="currentColor" strokeWidth="1.5" />
        ))}
      </svg>
      <span>
        {couple.groom[lang].slice(0, lang === 'hi' ? 2 : 1)}
        <i>♥</i>
        {couple.bride[lang].slice(0, lang === 'hi' ? 2 : 1)}
      </span>
    </div>
  )
}

/** Fireworks over a lake palace, with the couple watching */
function Finale() {
  const bursts = [
    { x: 70, y: 70, r: 44, c: '#FFD27A', d: 0 },
    { x: 205, y: 48, r: 56, c: '#FF8A5C', d: 0.9 },
    { x: 318, y: 88, r: 40, c: '#FFC2D1', d: 1.7 },
    { x: 140, y: 128, r: 30, c: '#FFE9B0', d: 2.3 },
  ]
  return (
    <svg className="finale-art" viewBox="0 0 390 420" preserveAspectRatio="xMidYMax slice" aria-hidden="true">
      <defs>
        <linearGradient id="dusk" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#1B0508" />
          <stop offset=".45" stopColor="#5A1016" />
          <stop offset=".68" stopColor="#C2502A" />
        </linearGradient>
      </defs>
      <path d="M0 0h390v420H0z" fill="url(#dusk)" />
      {bursts.map((b) => (
        <g key={b.x} transform={`translate(${b.x} ${b.y})`}>
          <g className="burst" style={{ animationDelay: `${b.d}s` }} stroke={b.c} strokeWidth="2.4" strokeLinecap="round">
            {Array.from({ length: 16 }, (_, i) => (
              <path key={i} d={`M0 ${-b.r * 0.35}V${-b.r * (i % 2 ? 0.75 : 1)}`} transform={`rotate(${i * 22.5})`} />
            ))}
          </g>
        </g>
      ))}
      {/* lake palace */}
      <g fill="#2A0A10">
        <path d="M0 286h390v16H0z" />
        <path d="M46 286v-46h22v-12q14-26 28 0v12h40v-20q0-6 6-6 4-40 53-52 49 12 53 52 6 0 6 6v20h40v-12q14-26 28 0v12h22v46z" />
        <path d="M195 146v24M82 208v14M308 208v14" stroke="#2A0A10" strokeWidth="3" />
      </g>
      <g fill="#FFC766">
        {[60, 84, 108, 160, 184, 208, 232, 284, 308, 332].map((x) => (
          <path key={x} d={`M${x - 6} 278v-14q6-10 12 0v14z`} />
        ))}
        <path d="M172 246v-16q6-10 12 0v16zM206 246v-16q6-10 12 0v16z" />
      </g>
      <path d="M0 302h390v118H0z" fill="#3A0C14" />
      <g stroke="#FFB45C" strokeLinecap="round" strokeWidth="3" opacity=".6">
        {[60, 108, 160, 208, 232, 284, 332].map((x, i) => (
          <path key={x} d={`M${x - 8} ${312 + (i % 3) * 5}h16M${x - 5} ${324 + (i % 2) * 6}h10M${x - 3} ${340 + (i % 3) * 4}h6`} />
        ))}
      </g>
      {/* terrace with the couple, seen from behind */}
      <path d="M0 396h390v24H0z" fill="#120306" />
      <g fill="#120306">
        <path d="M150 398l4-52q2-22 18-24 16 2 18 24l4 52z" />
        <circle cx="172" cy="308" r="12" />
        <path d="M158 304q0-17 15-17 14 0 14 15-14-6-29 2zM174 288q-2-13 7-18 3 10-3 18z" />
        <path d="M192 398q4-40 14-54 0-46 18-48 19 2 19 48 10 16 14 54z" />
        <path d="M186 344q12 8 24 4" stroke="#120306" strokeWidth="9" fill="none" />
      </g>
    </svg>
  )
}

export default function Envelope({ lang }: { lang: Lang }) {
  const [step, setStep] = useState<'closed' | 'opening' | 'open'>('closed')
  useScrollLock(step !== 'open')

  function open() {
    setStep('opening')
    setTimeout(() => setStep('open'), 3000)
  }

  return (
    <div className="design t-letter">
      {step !== 'open' && (
        <div className={`stage ${step}`}>
          <p className="stage-title">{t.top[lang]}</p>
          <div className="envelope">
            <div className="env-back" />
            <div className="env-card">
              <Monogram lang={lang} />
            </div>
            <div className="env-front" />
            <div className="env-flap" />
            <button className="env-seal" onClick={open} disabled={step === 'opening'} aria-label={t.tap[lang]}>
              {couple.groom.en[0]}♥{couple.bride.en[0]}
            </button>
          </div>
          <p className="stage-hint">{t.tap[lang]}</p>
        </div>
      )}

      <main inert={step === 'closed'}>
        <header className="cover">
          <p>{words.blessing[lang]}</p>
          <Monogram lang={lang} />
          <h1>
            <span>{couple.groom[lang]}</span> <small>{words.and[lang]}</small> <span>{couple.bride[lang]}</span>
          </h1>
          <p className="invite">{words.inviteLine[lang]}</p>
          <p className="parents">{couple.groomParents[lang]}</p>
          <p className="parents">{couple.brideParents[lang]}</p>
        </header>

        <ol className="scenes">
          {events.map((e) => (
            <li key={e.id} className={`scene scene-${e.id}`}>
              <div className="window">
                <svg viewBox="0 0 200 276" aria-hidden="true">
                  <path d={CUSP} className="window-glow" />
                  <path d={CUSP} fill="none" stroke="currentColor" strokeWidth="2" />
                  <path d={CUSP} fill="none" stroke="currentColor" strokeWidth="1" transform="translate(9 13) scale(.91 .95)" />
                </svg>
                <div className="window-art">
                  <EventDoodle id={e.id} />
                </div>
              </div>
              <h2>{e.name[lang]}</h2>
              <p className="scene-about">{e.about[lang]}</p>
              <p className="scene-when">
                {e.date[lang]}
                <br />
                {e.time[lang]}
              </p>
              <p>{e.venue[lang]}</p>
              <Directions event={e} lang={lang} />
            </li>
          ))}
        </ol>

        <section className="wait">
          <div className="wait-frame">
            <Countdown lang={lang} title={t.wait} />
          </div>
        </section>
        <Wishes lang={lang} />
        <Rsvp lang={lang} />
        <footer className="finale">
          <Finale />
          <h2>{t.end[lang]}</h2>
        </footer>
      </main>
    </div>
  )
}
