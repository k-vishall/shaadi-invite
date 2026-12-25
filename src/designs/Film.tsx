/* Design 4: a hand-painted Hindi film poster, with tickets for the functions */
import '@fontsource/rozha-one'
import '@fontsource/khand/500.css'
import '@fontsource/khand/700.css'
import './film.css'
import { couple, events, filmWords as t, words, type Lang } from '../details'
import { Bust, EventDoodle } from '../components/Doodles'
import { Directions, Rsvp, useCountdown, Wishes } from '../components/Sections'

function Leader({ lang }: { lang: Lang }) {
  const { done, units } = useCountdown()
  const [days, ...rest] = units
  if (done) return <h2>{words.countdownDone[lang]}</h2>
  return (
    <>
      <h2>{t.countdown[lang]}</h2>
      <div role="timer">
        <div className="leader">
          <i className="sweep" />
          <b>{days.value}</b>
          <span>{days.label[lang]}</span>
        </div>
        <p className="leader-rest">
          {rest.map((u) => (
            <span key={u.id}>
              <b>{u.value}</b> {u.label[lang]}
            </span>
          ))}
        </p>
      </div>
    </>
  )
}

export default function Film({ lang }: { lang: Lang }) {
  return (
    <div className="design t-film">
      <header className="poster">
        <p className="banner">{t.banner[lang]}</p>
        <h1>
          <span>{couple.groom[lang]}</span>
          <small>{t.weds[lang]}</small>
          <span>{couple.bride[lang]}</span>
        </h1>
        <div className="stars">
          <div className="star-groom">
            <Bust who="groom" />
          </div>
          <div className="star-bride">
            <Bust who="bride" />
          </div>
        </div>
        <div className="credits">
          <p className="tagline">{t.tagline[lang]}</p>
          <p>{couple.groomParents[lang]}</p>
          <p>{couple.brideParents[lang]}</p>
        </div>
      </header>

      <p className="film-invite">{words.inviteLine[lang]}</p>

      <section className="shows">
        <h2>{t.events[lang]}</h2>
        <ol>
          {events.map((e, i) => (
            <li key={e.id} className="ticket">
              <div className="stub">
                <EventDoodle id={e.id} />
                <p>
                  {t.show[lang]} {i + 1}
                </p>
              </div>
              <div className="ticket-main">
                <h3>{e.name[lang]}</h3>
                <p>{e.about[lang]}</p>
                <p className="ticket-when">
                  {e.date[lang]}
                  <br />
                  {e.time[lang]}
                </p>
                <p>{e.venue[lang]}</p>
                <p className="admit">{t.admit[lang]}</p>
                <Directions event={e} lang={lang} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="leader-section">
        <Leader lang={lang} />
      </section>
      <Wishes lang={lang} title={t.wishes} />
      <Rsvp lang={lang} title={t.reply} />
      <footer className="film-end">{t.end[lang]}</footer>
    </div>
  )
}
