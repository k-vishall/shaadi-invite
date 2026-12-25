/* The working parts every design shares: countdown, directions, wishes board and reply form. */
import { useEffect, useState, type FormEvent } from 'react'
import { events, weddingMoment, whatsappNumber, words, type EventId, type Lang, type Text, type WeddingEvent } from '../details'
import { addWish, loadWishes, removeWish, type Wish } from '../wishes-store'

export function useCountdown() {
  const [now, setNow] = useState(Date.now)
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000)
    return () => clearInterval(timer)
  }, [])
  const s = Math.max(0, Math.floor((new Date(weddingMoment).getTime() - now) / 1000))
  const unit = (id: 'days' | 'hours' | 'minutes' | 'seconds', value: number) => ({
    id,
    value: String(value).padStart(2, '0'),
    label: words[id],
  })
  return {
    done: s === 0,
    units: [
      unit('days', Math.floor(s / 86400)),
      unit('hours', Math.floor(s / 3600) % 24),
      unit('minutes', Math.floor(s / 60) % 60),
      unit('seconds', s % 60),
    ],
  }
}

/** Heading plus four number boxes. Each design styles .clock in its own way. */
export function Countdown({ lang, title = words.countdownTitle }: { lang: Lang; title?: Text }) {
  const { done, units } = useCountdown()
  return (
    <>
      <h2>{done ? words.countdownDone[lang] : title[lang]}</h2>
      {!done && (
        <div className="clock" role="timer">
          {units.map((u) => (
            <div key={u.id} className={`unit-${u.id}`}>
              <b>{u.value}</b>
              <span>{u.label[lang]}</span>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export function Directions({ event, lang }: { event: WeddingEvent; lang: Lang }) {
  if (!event.mapSearch) return null
  return (
    <a
      className="btn btn-line"
      href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(event.mapSearch)}`}
      target="_blank"
      rel="noreferrer"
    >
      {words.directions[lang]}
    </a>
  )
}

/** Stops the page from scrolling while an opening scene is on screen */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    document.body.style.overflow = locked ? 'hidden' : ''
    return () => {
      document.body.style.overflow = ''
    }
  }, [locked])
}

const noteColours = ['#FFE27A', '#FFB4A8', '#BFE8C9', '#FFD0E4', '#FFF4DC']

export function Wishes({ lang, title = words.wishesTitle }: { lang: Lang; title?: Text }) {
  const [wishes, setWishes] = useState<Wish[]>([])
  const [name, setName] = useState('')
  const [text, setText] = useState('')
  const [pinned, setPinned] = useState(false)

  useEffect(() => {
    void loadWishes().then(setWishes)
  }, [])

  async function submit(e: FormEvent) {
    e.preventDefault()
    if (!name.trim() || !text.trim()) return
    const wish = await addWish(name.trim(), text.trim())
    setWishes((list) => [wish, ...list])
    setText('')
    setPinned(true)
  }

  async function remove(id: string) {
    await removeWish(id)
    setWishes((list) => list.filter((w) => w.id !== id))
  }

  return (
    <section id="wishes" className="wishes">
      <h2>{title[lang]}</h2>
      <p>{words.wishesIntro[lang]}</p>

      <form className="card" onSubmit={submit}>
        <label>
          {words.yourName[lang]}
          <input value={name} onChange={(e) => setName(e.target.value)} maxLength={40} required autoComplete="name" />
        </label>
        <label>
          {words.yourWish[lang]}
          <textarea
            value={text}
            onChange={(e) => {
              setText(e.target.value)
              setPinned(false)
            }}
            maxLength={220}
            rows={3}
            required
          />
        </label>
        <button className="btn">{words.pinNote[lang]}</button>
        <p className="status" role="status">
          {pinned ? words.pinned[lang] : ''}
        </p>
      </form>

      <div className="board">
        {wishes.length === 0 && <p className="empty">{words.noWishes[lang]}</p>}
        {wishes.map((w) => {
          // Colour and tilt come from the note's own time, so they never change on re-render
          const seed = w.createdAt % 997
          return (
            <article
              key={w.id}
              className="note"
              style={{ background: noteColours[seed % noteColours.length], rotate: `${(seed % 7) - 3}deg` }}
            >
              <p>{w.text}</p>
              <footer>
                <span>{w.name}</span>
                <button type="button" onClick={() => void remove(w.id)}>
                  {words.removeNote[lang]}
                </button>
              </footer>
            </article>
          )
        })}
      </div>
      <p className="small">{words.localNote[lang]}</p>
    </section>
  )
}

export function Rsvp({ lang, title = words.rsvpTitle }: { lang: Lang; title?: Text }) {
  const [name, setName] = useState('')
  const [coming, setComing] = useState(true)
  const [guests, setGuests] = useState(1)
  const [chosen, setChosen] = useState<EventId[]>(events.map((e) => e.id))
  const [error, setError] = useState<Text | null>(null)

  function send(e: FormEvent) {
    e.preventDefault()
    if (!name.trim()) return setError(words.needName)
    if (coming && chosen.length === 0) return setError(words.needEvent)
    const lines = [`${name.trim()}: ${coming ? words.msgComing[lang] : words.msgNotComing[lang]}`]
    if (coming) {
      lines.push(`${words.guests[lang]} ${guests}`)
      lines.push(
        `${words.whichEvents[lang]} ${events
          .filter((ev) => chosen.includes(ev.id))
          .map((ev) => ev.name[lang])
          .join(', ')}`,
      )
    }
    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(lines.join('\n'))}`, '_blank', 'noopener')
  }

  function toggle(id: EventId) {
    setChosen((c) => (c.includes(id) ? c.filter((x) => x !== id) : [...c, id]))
    setError(null)
  }

  return (
    <section id="rsvp" className="rsvp">
      <h2>{title[lang]}</h2>
      <form className="card" onSubmit={send} noValidate>
        <label>
          {words.yourName[lang]}
          <input
            value={name}
            onChange={(e) => {
              setName(e.target.value)
              setError(null)
            }}
            maxLength={40}
            autoComplete="name"
          />
        </label>

        <div className="choice">
          <button type="button" aria-pressed={coming} onClick={() => setComing(true)}>
            {words.yes[lang]}
          </button>
          <button type="button" aria-pressed={!coming} onClick={() => setComing(false)}>
            {words.no[lang]}
          </button>
        </div>

        {coming && (
          <>
            <div className="stepper">
              <span>{words.guests[lang]}</span>
              <button type="button" aria-label="−1" onClick={() => setGuests((g) => Math.max(1, g - 1))}>
                −
              </button>
              <output>{guests}</output>
              <button type="button" aria-label="+1" onClick={() => setGuests((g) => Math.min(20, g + 1))}>
                +
              </button>
            </div>
            <fieldset>
              <legend>{words.whichEvents[lang]}</legend>
              {events.map((ev) => (
                <label key={ev.id} className="chip">
                  <input type="checkbox" checked={chosen.includes(ev.id)} onChange={() => toggle(ev.id)} />
                  <span>{ev.name[lang]}</span>
                </label>
              ))}
            </fieldset>
          </>
        )}

        <button className="btn">{words.sendWhatsapp[lang]}</button>
        <p className="status error" role="alert">
          {error?.[lang]}
        </p>
      </form>
    </section>
  )
}
