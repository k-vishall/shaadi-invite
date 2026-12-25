/* Design 9: a pink city haveli. A function waits behind every window. */
import { useState, type ReactNode } from 'react'
import '@fontsource/gotu'
import '@fontsource/laila/500.css'
import '@fontsource/laila/700.css'
import './haveli.css'
import { couple, events, haveliWords as t, words, type EventId, type Lang } from '../details'
import { Bust, EventDoodle } from '../components/Doodles'
import { CUSP, CuspClip } from '../components/Motifs'
import { Countdown, Directions, Rsvp, Wishes } from '../components/Sections'

/** Arched window with two wooden shutters */
function Window({ open, children }: { open: boolean; children: ReactNode }) {
  return (
    <span className={`jharokha ${open ? 'open' : ''}`}>
      <span className="pane">
        <span className="pane-art">{children}</span>
        <i className="shutter s-left" />
        <i className="shutter s-right" />
      </span>
      <svg viewBox="0 0 200 270" aria-hidden="true">
        <path d={CUSP} fill="none" stroke="#fff" strokeWidth="8" />
        <path d={CUSP} fill="none" stroke="#8E2F3C" strokeWidth="2" />
      </svg>
    </span>
  )
}

/** Row of small domes along the roof */
function Roof() {
  return (
    <svg className="roof" viewBox="0 0 390 120" aria-hidden="true">
      <g fill="#E88B86" stroke="#fff" strokeWidth="3" strokeLinejoin="round">
        <path d="M0 120V84h390v36z" />
        {[40, 118, 272, 350].map((x) => (
          <g key={x}>
            <path d={`M${x - 26} 84v-22h52v22z`} />
            <path d={`M${x - 32} 62q4-30 32-34 28 4 32 34z`} />
            <path d={`M${x} 28v-14`} />
          </g>
        ))}
        <path d="M152 84V50h86v34z" />
        <path d="M142 50q6-40 53-44 47 4 53 44z" />
        <path d="M195 6V-6" />
      </g>
      <g fill="#8E2F3C">
        {[28, 40, 52, 106, 118, 130, 260, 272, 284, 338, 350, 362].map((x) => (
          <path key={x} d={`M${x - 4} 82V72q4-7 8 0v10z`} />
        ))}
        {[168, 186, 204, 222].map((x) => (
          <path key={x} d={`M${x - 6} 82V64q6-10 12 0v18z`} />
        ))}
      </g>
    </svg>
  )
}

export default function Haveli({ lang }: { lang: Lang }) {
  const [front, setFront] = useState({ groom: false, bride: false })
  const [opened, setOpened] = useState<EventId[]>([events[0].id])
  const toggle = (id: EventId) => setOpened((o) => (o.includes(id) ? o.filter((x) => x !== id) : [...o, id]))

  return (
    <div className="design t-haveli">
      <CuspClip />
      <header className="facade">
        <Roof />
        <div className="wall">
          <p className="blessing">{words.blessing[lang]}</p>
          <div className="front-windows">
            {(['groom', 'bride'] as const).map((who) => (
              <button key={who} aria-pressed={front[who]} aria-label={couple[who][lang]} onClick={() => setFront((f) => ({ ...f, [who]: !f[who] }))}>
                <Window open={front[who]}>
                  <Bust who={who} />
                </Window>
              </button>
            ))}
          </div>
          <div className="balcony">
            <h1>
              <span>{couple.groom[lang]}</span> <small>{words.and[lang]}</small> <span>{couple.bride[lang]}</span>
            </h1>
          </div>
          <p className="haveli-hint">{t.tap[lang]}</p>
        </div>
      </header>

      <section className="haveli-invite">
        <p>{words.inviteLine[lang]}</p>
        <p className="parents">{couple.groomParents[lang]}</p>
        <p className="parents">{couple.brideParents[lang]}</p>
      </section>

      <section className="windows">
        <h2>{t.events[lang]}</h2>
        <ol>
          {events.map((e) => {
            const open = opened.includes(e.id)
            return (
              <li key={e.id} className={`win-${e.id}`}>
                <button aria-expanded={open} onClick={() => toggle(e.id)}>
                  <Window open={open}>
                    <EventDoodle id={e.id} />
                  </Window>
                  <span className="win-label">
                    <strong>{e.name[lang]}</strong>
                    <span>{e.date[lang]}</span>
                    {!open && <em>{t.open[lang]}</em>}
                  </span>
                </button>
                {open && (
                  <div className="win-more">
                    <p>{e.about[lang]}</p>
                    <p>
                      <b>{e.time[lang]}</b>, {e.venue[lang]}
                    </p>
                    <Directions event={e} lang={lang} />
                  </div>
                )}
              </li>
            )
          })}
        </ol>
      </section>

      <section className="haveli-night">
        <Countdown lang={lang} title={t.countdown} />
      </section>
      <Wishes lang={lang} title={t.wishes} />
      <Rsvp lang={lang} />
    </div>
  )
}
