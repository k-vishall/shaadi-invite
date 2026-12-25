/* Design 1: guests open palace doors */
import { useState } from 'react'
import './palace.css'
import { couple, events, words, type Lang } from '../details'
import { Couple, Diya, Elephant, EventDoodle, Toran } from '../components/Doodles'
import { Countdown, Directions, Rsvp, useScrollLock, Wishes } from '../components/Sections'

const petalColours = ['#F59E0B', '#C8102E', '#FF6F91', '#FFD166']
const goTo = (id: string) => document.getElementById(id)?.scrollIntoView()

export default function Palace({ lang }: { lang: Lang }) {
  const [gate, setGate] = useState<'closed' | 'opening' | 'open'>('closed')
  const [petals, setPetals] = useState<{ id: number; left: number; delay: number }[]>([])
  useScrollLock(gate === 'closed')

  function shower() {
    const batch = Date.now()
    setPetals(Array.from({ length: 36 }, (_, i) => ({ id: batch + i, left: Math.random() * 100, delay: Math.random() * 0.9 })))
  }

  function open() {
    setGate('opening')
    shower()
    setTimeout(() => setGate('open'), 1400)
  }

  return (
    <div className="design t-palace">
      {gate !== 'open' && (
        <div className={`gate ${gate}`}>
          <div className="door left" />
          <div className="door right" />
          <div className="seal">
            <Diya />
            <p>{words.gateLine[lang]}</p>
            <p className="gate-names">
              {couple.groom[lang]} <span>{words.and[lang]}</span> {couple.bride[lang]}
            </p>
            <button className="btn btn-gold" onClick={open}>
              {words.openInvite[lang]}
            </button>
          </div>
        </div>
      )}

      <div className="petals" aria-hidden="true">
        {petals.map((p, i) => (
          <i key={p.id} style={{ left: `${p.left}%`, animationDelay: `${p.delay}s`, background: petalColours[i % 4] }} />
        ))}
      </div>

      <main inert={gate === 'closed'}>
        <header id="home" className="hero">
          <Toran />
          <p className="blessing">{words.blessing[lang]}</p>
          <h1>
            <span>{couple.groom[lang]}</span>
            <small>{words.and[lang]}</small>
            <span>{couple.bride[lang]}</span>
          </h1>
          <button className="arch" onClick={shower} aria-label={words.tapCouple[lang]}>
            <Couple />
          </button>
          <p className="hint">{words.tapCouple[lang]}</p>
          <p className="invite">{words.inviteLine[lang]}</p>
          <p className="parents">{couple.groomParents[lang]}</p>
          <p className="parents">{couple.brideParents[lang]}</p>
        </header>

        <section id="events" className="events">
          <h2>{words.eventsTitle[lang]}</h2>
          <ol>
            {events.map((e) => (
              <li key={e.id} className={`event event-${e.id}`}>
                <div className="event-art">
                  <EventDoodle id={e.id} />
                </div>
                <h3>{e.name[lang]}</h3>
                <p className="event-about">{e.about[lang]}</p>
                <p className="event-when">
                  <strong>{e.date[lang]}</strong>
                  <span>{e.time[lang]}</span>
                </p>
                <p>{e.venue[lang]}</p>
                <Directions event={e} lang={lang} />
              </li>
            ))}
          </ol>
        </section>

        <section className="countdown">
          <div className="procession">
            <Elephant flip />
            <Elephant />
          </div>
          <Countdown lang={lang} />
        </section>
        <Wishes lang={lang} />
        <Rsvp lang={lang} />

        <footer className="closing">
          <Diya />
          <p>{words.closing[lang]}</p>
        </footer>
      </main>

      <nav>
        <button onClick={() => goTo('home')}>{words.navHome[lang]}</button>
        <button onClick={() => goTo('events')}>{words.navEvents[lang]}</button>
        <button onClick={() => goTo('wishes')}>{words.navWishes[lang]}</button>
        <button onClick={() => goTo('rsvp')}>{words.navRsvp[lang]}</button>
      </nav>
    </div>
  )
}
