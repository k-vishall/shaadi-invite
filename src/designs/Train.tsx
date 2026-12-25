/* Design 10: a railway journey: station sign, ticket, route map and departure board */
import { useState } from 'react'
import '@fontsource/khand/500.css'
import '@fontsource/khand/700.css'
import '@fontsource/hind/400.css'
import '@fontsource/hind/600.css'
import './train.css'
import { couple, events, trainWords as t, weddingMoment, words, type Lang } from '../details'
import { Bust, EventDoodle } from '../components/Doodles'
import { Countdown, Directions, Rsvp, Wishes } from '../components/Sections'

function Engine() {
  return (
    <svg className="engine" viewBox="0 0 150 130" aria-hidden="true">
      <g stroke="#101820" strokeWidth="3" strokeLinejoin="round">
        <path d="M6 100V22h84q38 4 52 52v26z" fill="#C8202F" />
        <path d="M6 66h131q5 8 5 18H6z" fill="#FFD400" />
        <path d="M84 32h12q20 4 28 28H84z" fill="#CFEFFA" />
        <path d="M20 32h26v24H20zM52 32h22v24H52z" fill="#CFEFFA" />
        <circle cx="130" cy="90" r="7" fill="#FFF6C2" />
        <path d="M30 22v-10h30M60 12l-10-8" fill="none" />
        <path d="M2 100h146l-8 12H8z" fill="#39424C" />
        {[30, 58, 98, 124].map((x) => (
          <circle key={x} cx={x} cy="114" r="12" fill="#6C7884" />
        ))}
      </g>
    </svg>
  )
}

export default function Train({ lang }: { lang: Lang }) {
  const [runs, setRuns] = useState(0)
  const pnr = weddingMoment.slice(0, 10).split('-').reverse().join('')
  return (
    <div className="design t-train">
      <header className="station">
        <div className="sign">
          <h1>
            {/* Indian station signs always carry both scripts */}
            <span>{`${couple.groom.hi} ${words.and.hi} ${couple.bride.hi}`}</span>
            <span>{`${couple.groom.en} ${words.and.en} ${couple.bride.en}`}</span>
          </h1>
          <p>
            {t.junction.hi} / {t.junction.en}
          </p>
          <p className="height">{t.height[lang]}</p>
        </div>
        <div className="posts" aria-hidden="true">
          <i />
          <i />
        </div>
        <button key={runs} className="train" onClick={() => setRuns((r) => r + 1)} aria-label={`${couple.groom[lang]} ${words.and[lang]} ${couple.bride[lang]}`}>
          <span className="coach">
            <span className="coach-window">
              <Bust who="groom" />
            </span>
            <span className="coach-window">
              <Bust who="bride" />
            </span>
          </span>
          <Engine />
        </button>
        <div className="platform" />
      </header>

      <section className="ticket-section">
        <div className="rail-ticket">
          <h2>{t.ticket[lang]}</h2>
          <p className="pnr">PNR {pnr}</p>
          <dl>
            <div>
              <dt>{t.passengers[lang]}</dt>
              <dd>
                1. {couple.groom[lang]}
                <br />
                2. {couple.bride[lang]}
              </dd>
            </div>
            <div>
              <dt>{t.status[lang]}</dt>
              <dd className="confirmed">{t.confirmed[lang]}</dd>
            </div>
            <div>
              <dt>{t.from[lang]}</dt>
              <dd>{t.fromValue[lang]}</dd>
            </div>
            <div>
              <dt>{t.to[lang]}</dt>
              <dd>{t.toValue[lang]}</dd>
            </div>
          </dl>
          <p className="ticket-note">{words.inviteLine[lang]}</p>
          <p className="parents">{couple.groomParents[lang]}</p>
          <p className="parents">{couple.brideParents[lang]}</p>
        </div>
      </section>

      <section className="route">
        <h2>{t.events[lang]}</h2>
        <ol>
          {events.map((e) => (
            <li key={e.id}>
              <div className="stop-name">
                <h3>{e.name[lang]}</h3>
                <p>{e.date[lang]}, {e.time[lang]}</p>
              </div>
              <div className="stop-body">
                <div>
                  <p>{e.about[lang]}</p>
                  <p>{e.venue[lang]}</p>
                  <Directions event={e} lang={lang} />
                </div>
                <EventDoodle id={e.id} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="departures">
        <Countdown lang={lang} title={t.countdown} />
      </section>
      <Wishes lang={lang} title={t.wishes} />
      <Rsvp lang={lang} title={t.reply} />
    </div>
  )
}
