/* Design 5: two kites on one string over Basant mustard fields */
import '@fontsource/ranga/400.css'
import '@fontsource/ranga/700.css'
import '@fontsource/laila/500.css'
import '@fontsource/laila/700.css'
import './kites.css'
import { couple, events, kiteWords as t, words, type Lang } from '../details'
import { Couple, EventDoodle } from '../components/Doodles'
import { Kite } from '../components/Motifs'
import { Countdown, Directions, Rsvp, Wishes } from '../components/Sections'

const kiteColours: [string, string][] = [
  ['#E8336D', '#FFD23F'],
  ['#FFD23F', '#F07C1D'],
  ['#3FA34D', '#D8F06A'],
  ['#F07C1D', '#FFF3D6'],
  ['#C4161C', '#FFD23F'],
]

function Field() {
  return (
    <svg className="field" viewBox="0 0 390 130" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 40q90-34 200-10t190-8v108H0z" fill="#8CBF3F" />
      <path d="M0 62q120-34 230-6t160-10v84H0z" fill="#F6C21C" />
      <path d="M0 92q110-24 210-4t180-8v50H0z" fill="#E5A800" />
    </svg>
  )
}

export default function Kites({ lang }: { lang: Lang }) {
  return (
    <div className="design t-kites">
      <header className="sky">
        <i className="cloud c1" />
        <i className="cloud c2" />
        <i className="cloud c3" />
        <div className="pair">
          <svg className="pair-string" viewBox="0 0 390 470" aria-hidden="true">
            <path d="M112 190C114 262 150 292 195 310S246 364 195 364 144 328 195 310 288 304 284 256" fill="none" stroke="#12355B" strokeWidth="2.5" />
          </svg>
          <div className="big-kite k1">
            <Kite a="#E8336D" b="#FFD23F" />
            <b>{couple.groom[lang]}</b>
          </div>
          <div className="big-kite k2">
            <Kite a="#FFD23F" b="#F07C1D" />
            <b>{couple.bride[lang]}</b>
          </div>
        </div>
        <h1>
          {couple.groom[lang]} {words.and[lang]} {couple.bride[lang]}
        </h1>
        <p className="kite-line">{t.line[lang]}</p>
        <div className="couple-spot">
          <Couple />
        </div>
        <Field />
      </header>

      <section className="kite-invite">
        <p>{words.inviteLine[lang]}</p>
        <p className="parents">{couple.groomParents[lang]}</p>
        <p className="parents">{couple.brideParents[lang]}</p>
      </section>

      <section className="path">
        <h2>{t.events[lang]}</h2>
        <ol>
          {events.map((e, i) => (
            <li key={e.id}>
              <div className="stop">
                <div className="stop-kite" style={{ animationDelay: `${i * -0.7}s` }}>
                  <Kite a={kiteColours[i][0]} b={kiteColours[i][1]} />
                  <div className="stop-doodle">
                    <EventDoodle id={e.id} />
                  </div>
                </div>
                <div className="stop-text">
                  <h3>{e.name[lang]}</h3>
                  <p className="stop-when">
                    {e.date[lang]}
                    <br />
                    {e.time[lang]}
                  </p>
                  <p>{e.about[lang]}</p>
                  <p>{e.venue[lang]}</p>
                  <Directions event={e} lang={lang} />
                </div>
              </div>
              {i < events.length - 1 && (
                <svg className="string" viewBox="0 0 390 70" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M92 0C92 60 298 6 298 70" fill="none" stroke="#12355B" strokeWidth="2.5" vectorEffect="non-scaling-stroke" />
                </svg>
              )}
            </li>
          ))}
        </ol>
      </section>

      <section className="take-off">
        <Countdown lang={lang} title={t.countdown} />
      </section>
      <Wishes lang={lang} title={t.wishes} />
      <Rsvp lang={lang} title={t.reply} />
    </div>
  )
}
