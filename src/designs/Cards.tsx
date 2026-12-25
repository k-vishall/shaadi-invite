/* Design 7: king and queen of hearts. The five functions make a royal flush. */
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from 'react'
import '@fontsource/eczar/500.css'
import '@fontsource/eczar/800.css'
import './cards.css'
import { cardWords as t, couple, events, words, type Lang } from '../details'
import { Bust, EventDoodle } from '../components/Doodles'
import { Directions, Rsvp, useCountdown, Wishes } from '../components/Sections'

const ranks = ['10', 'J', 'Q', 'K', 'A']

function Corners({ rank }: { rank: string }) {
  return (
    <>
      <span className="corner" aria-hidden="true">
        {rank}
        <i>♥</i>
      </span>
      <span className="corner corner-end" aria-hidden="true">
        {rank}
        <i>♥</i>
      </span>
    </>
  )
}

function FlipCard({ open, className, children }: { open: boolean; className: string; children: ReactNode }) {
  return (
    <div className={`flip ${className} ${open ? 'open' : ''}`}>
      <div className="face back-face" />
      <div className="face front-face">{children}</div>
    </div>
  )
}

function CountdownHand({ lang }: { lang: Lang }) {
  const { done, units } = useCountdown()
  return (
    <section className="count-hand">
      <h2>{done ? words.countdownDone[lang] : t.countdown[lang]}</h2>
      {!done && (
        <div className="clock" role="timer">
          {units.map((u) => (
            <div key={u.id}>
              <b>{u.value}</b>
              <span>{u.label[lang]}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}

/** Five cards in a pile. Throw the top one by finger, mouse, button or arrow key. */
function Deck({ lang }: { lang: Lang }) {
  const [top, setTop] = useState(0)
  const [drag, setDrag] = useState(0)
  const [throwing, setThrowing] = useState(0)
  const start = useRef<number | null>(null)
  const count = events.length

  function next(direction = -1) {
    if (throwing) return
    setThrowing(direction)
    setTimeout(() => {
      setTop((n) => (n + 1) % count)
      setThrowing(0)
      setDrag(0)
    }, 320)
  }

  function back() {
    if (!throwing) setTop((n) => (n + count - 1) % count)
  }

  function release(e: PointerEvent) {
    if (start.current === null) return
    const moved = e.clientX - start.current
    start.current = null
    // A clear drag or a simple tap throws the card. A small nudge puts it back.
    if (Math.abs(moved) > 50) next(Math.sign(moved))
    else if (Math.abs(moved) < 6 && e.type === 'pointerup') next()
    else setDrag(0)
  }

  return (
    <section
      className="hand"
      onKeyDown={(e) => {
        if (e.key === 'ArrowRight') next()
        if (e.key === 'ArrowLeft') back()
      }}
    >
      <h2>{t.events[lang]}</h2>
      <p>{t.swipe[lang]}</p>
      <div className="deck">
        {events.map((e, i) => {
          const place = (i - top + count) % count
          const isTop = place === 0
          const x = isTop ? (throwing ? throwing * 640 : drag) : 0
          return (
            <article
              key={e.id}
              className={`play-card ${isTop && start.current !== null ? 'held' : ''}`}
              aria-hidden={!isTop}
              style={{
                zIndex: count - place,
                transform: isTop
                  ? `translateX(${x}px) rotate(${x / 16 - 1.5}deg)`
                  : `translate(${place * 9}px, ${place * 7}px) rotate(${place * 3.2 - 1.5}deg)`,
              }}
              onPointerDown={(ev) => {
                // Let taps on the directions link through
                if (!isTop || throwing || (ev.target as Element).closest('a')) return
                start.current = ev.clientX
                ev.currentTarget.setPointerCapture(ev.pointerId)
              }}
              onPointerMove={(ev) => {
                if (isTop && start.current !== null) setDrag(ev.clientX - start.current)
              }}
              onPointerUp={release}
              onPointerCancel={release}
            >
              <Corners rank={ranks[i]} />
              <div className="play-art">
                <EventDoodle id={e.id} />
              </div>
              <h3>{e.name[lang]}</h3>
              <p>{e.about[lang]}</p>
              <p className="play-when">
                {e.date[lang]}
                <br />
                {e.time[lang]}
              </p>
              <p>{e.venue[lang]}</p>
              <Directions event={e} lang={lang} />
            </article>
          )
        })}
      </div>
      <div className="deck-buttons">
        <button className="btn" onClick={back}>
          {t.lastCard[lang]}
        </button>
        <output>
          {top + 1}/{count}
        </output>
        <button className="btn" onClick={() => next()}>
          {t.nextCard[lang]}
        </button>
      </div>
    </section>
  )
}

export default function Cards({ lang }: { lang: Lang }) {
  const [open, setOpen] = useState(false)
  // The cards are dealt, then turn over by themselves. A tap turns them again.
  useEffect(() => {
    const timer = setTimeout(() => setOpen(true), 1900)
    return () => clearTimeout(timer)
  }, [])
  return (
    <div className="design t-cards">
      <header className="table">
        <button className="deal" onClick={() => setOpen((o) => !o)} aria-label={t.tap[lang]}>
          <FlipCard open={open} className="flip-king">
            <Corners rank="K" />
            <div className="court">
              <Bust who="groom" />
              <Bust who="groom" />
            </div>
          </FlipCard>
          <FlipCard open={open} className="flip-queen">
            <Corners rank="Q" />
            <div className="court">
              <Bust who="bride" />
              <Bust who="bride" />
            </div>
          </FlipCard>
        </button>
        <h1>
          {couple.groom[lang]} <small>{words.and[lang]}</small> {couple.bride[lang]}
        </h1>
        <p className="table-line">{(open ? t.title : t.tap)[lang]}</p>
      </header>

      <section className="table-invite">
        <p>{words.inviteLine[lang]}</p>
        <p className="parents">{couple.groomParents[lang]}</p>
        <p className="parents">{couple.brideParents[lang]}</p>
      </section>

      <Deck lang={lang} />

      <CountdownHand lang={lang} />
      <Wishes lang={lang} title={t.wishes} />
      <Rsvp lang={lang} title={t.reply} />
    </div>
  )
}
