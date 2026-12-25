/* Design 8: the wedding told by the family's own group chat */
import '@fontsource/hind/400.css'
import '@fontsource/hind/600.css'
import '@fontsource/hind/700.css'
import './chat.css'
import { chat, chatWords as t, couple, events, words, type Lang } from '../details'
import { Bust, Couple, EventDoodle } from '../components/Doodles'
import { Directions, Rsvp, useCountdown, Wishes } from '../components/Sections'

/** Small message times: 9:01, 9:02 and so on */
const clockTime = (i: number) => `9:${String(i + 1).padStart(2, '0')}`

function Pinned({ lang }: { lang: Lang }) {
  const { done, units } = useCountdown()
  return (
    <div className="pinned" role="timer">
      <span aria-hidden="true">📌</span>
      {done ? (
        <p>{words.countdownDone[lang]}</p>
      ) : (
        <p>
          {words.countdownTitle[lang]}{' '}
          <b>
            {units.map((u) => (
              <span key={u.id} className="pin-unit">
                {u.value} {u.label[lang]}{' '}
              </span>
            ))}
          </b>
        </p>
      )}
    </div>
  )
}

export default function Chat({ lang }: { lang: Lang }) {
  return (
    <div className="design t-chat">
      <header className="chat-head">
        <div className="group-photo">
          <Couple />
        </div>
        <div>
          <h1>{t.group[lang]}</h1>
          <p>{t.members[lang]}</p>
        </div>
      </header>
      <Pinned lang={lang} />

      <main className="thread">
        <p className="system">{t.added[lang]}</p>

        <article className="bubble photo-bubble left">
          <div className="photo">
            <p className="photo-names">
              {couple.groom[lang]} {words.and[lang]} {couple.bride[lang]}
            </p>
            <Couple />
          </div>
          <p>{words.inviteLine[lang]}</p>
          <p className="parents">{couple.groomParents[lang]}</p>
          <p className="parents">{couple.brideParents[lang]}</p>
          <time>9:00</time>
        </article>

        {chat.map((m, i) => {
          const event = events.find((e) => e.id === m.event)
          return (
            <div key={i} className={`message ${m.side}`}>
              <div className="face-dot" style={{ background: m.colour }} aria-hidden="true">
                {m.who.en === couple.groom.en ? (
                  <Bust who="groom" />
                ) : m.who.en === couple.bride.en ? (
                  <Bust who="bride" />
                ) : (
                  m.who[lang].slice(0, lang === 'hi' ? 2 : 1)
                )}
              </div>
              <article className="bubble">
                <h3 style={{ color: m.colour }}>{m.who[lang]}</h3>
                <p>{m.text[lang]}</p>
                {event && (
                  <div className={`event-card card-${event.id}`}>
                    <div className="event-card-art">
                      <EventDoodle id={event.id} />
                    </div>
                    <h2>{event.name[lang]}</h2>
                    <p>
                      <b>{event.date[lang]}</b>, {event.time[lang]}
                    </p>
                    <p>{event.venue[lang]}</p>
                    <Directions event={event} lang={lang} />
                  </div>
                )}
                <time>{clockTime(i)}</time>
              </article>
            </div>
          )
        })}
      </main>

      <Rsvp lang={lang} title={t.reply} />
      <Wishes lang={lang} title={t.wishes} />
    </div>
  )
}
