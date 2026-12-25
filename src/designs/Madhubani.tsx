/* Design 6: a Madhubani wall painting that starts as ink lines and fills with colour on tap */
import { useState } from 'react'
import '@fontsource/jaini'
import '@fontsource/kalam/400.css'
import '@fontsource/kalam/700.css'
import './madhubani.css'
import { couple, events, madhubaniWords as t, words, type Lang } from '../details'
import { EventDoodle } from '../components/Doodles'
import { Fish } from '../components/Motifs'
import { Countdown, Directions, Rsvp, Wishes } from '../components/Sections'

const INK = 'var(--line)'
const pen = { stroke: INK, strokeWidth: 2.2, strokeLinejoin: 'round', strokeLinecap: 'round' } as const

/** Side face with the large fish-shaped eye of Mithila paintings. Looks to the right. */
function Profile({ bride = false }: { bride?: boolean }) {
  const cloth = bride ? 'var(--red)' : 'var(--yellow)'
  return (
    <g>
      {/* body */}
      <path d="M24 262q-4-74 34-92h34q30 14 34 92z" fill={cloth} {...pen} />
      <path d="M32 262q0-60 32-84M44 262q2-48 28-80M58 262q4-40 20-78M72 262q4-36 12-78M88 262q2-40 4-74M104 262q-2-40-10-70" fill="none" stroke={INK} strokeWidth="1.3" />
      <path d="M26 236h99M27 246h98" fill="none" {...pen} strokeWidth={1.6} />
      {/* neck and face */}
      <path d="M58 176v-26h30v26q-14 12-30 0z" fill="var(--skin)" {...pen} />
      <path d="M46 98q2-34 36-34 28 0 32 32l15 20q2 5-6 5l-1 6q5 3 1 6 3 4-1 7-1 15-19 15-52 4-57-57z" fill="var(--skin)" {...pen} />
      {/* eye */}
      <path d="M72 102q18-16 38-2-18 16-38 2z" fill="#fff" {...pen} />
      <circle cx="93" cy="100" r="6" fill={INK} />
      <path d="M68 90q20-16 44-4" fill="none" {...pen} strokeWidth={3} />
      <path d="M108 133q6 1 12-1" fill="none" {...pen} />
      {bride ? (
        <>
          {/* veil, tikka, nose ring, earring */}
          <path d="M112 74Q92 40 58 50 18 64 20 150q0 50-10 112h30q-4-60 18-90-14-24-8-60 4-34 36-38 14-2 26 0z" fill="var(--red)" {...pen} />
          <path d="M34 92q-6 80-14 168M46 80q-14 60-10 100" fill="none" stroke={INK} strokeWidth="1.3" strokeDasharray="2 6" />
          <path d="M104 72q4 8 2 14" fill="none" {...pen} />
          <circle cx="106" cy="89" r="3.6" fill="var(--yellow)" {...pen} />
          <circle cx="119" cy="128" r="6.5" fill="none" {...pen} strokeWidth={1.8} />
          <path d="M62 124l-6 14h12z" fill="var(--yellow)" {...pen} />
        </>
      ) : (
        <>
          {/* turban, moustache, earring */}
          <path d="M40 92Q30 34 82 34q42 0 38 44-38-14-80 14z" fill="var(--pink)" {...pen} />
          <path d="M42 80q32-26 76-14M46 64q30-22 68-12M58 48q22-12 44-6" fill="none" {...pen} strokeWidth={1.6} />
          <path d="M80 34q-16-24 2-32 16 12 4 32z" fill="var(--green)" {...pen} />
          <path d="M42 88q-20 26-18 60 12-6 20-24z" fill="var(--pink)" {...pen} />
          <path d="M100 126q12-8 22 0-6 6-22 0z" fill={INK} />
          <circle cx="62" cy="120" r="5" fill="var(--yellow)" {...pen} />
        </>
      )}
      <path d="M60 184q18 16 34-2M56 194q22 20 42-2" fill="none" {...pen} strokeWidth={3} strokeDasharray=".1 6" />
    </g>
  )
}

function Painting() {
  return (
    <svg viewBox="0 0 340 400" aria-hidden="true">
      {/* sun with a face */}
      <g transform="translate(170 62)">
        {Array.from({ length: 20 }, (_, i) => (
          <path key={i} d="M-6-38L0-58 6-38z" transform={`rotate(${i * 18})`} fill={i % 2 ? 'var(--red)' : 'var(--yellow)'} {...pen} strokeWidth={1.8} />
        ))}
        <circle r="37" fill="var(--yellow)" {...pen} />
        <circle r="30" fill="none" {...pen} strokeWidth={1.4} />
        <path d="M-20-6q8-7 16 0-8 7-16 0zM4-6q8-7 16 0-8 7-16 0z" fill="#fff" {...pen} strokeWidth={1.6} />
        <circle cx="-12" cy="-6" r="2.4" fill={INK} />
        <circle cx="12" cy="-6" r="2.4" fill={INK} />
        <path d="M0-4v10M-10 14q10 8 20 0" fill="none" {...pen} />
      </g>
      {/* leafy branches */}
      {[0, 1].map((side) => (
        <g key={side} transform={side ? 'translate(340 0) scale(-1 1)' : undefined}>
          <path d="M8 118Q40 40 104 16" fill="none" {...pen} />
          {[
            [14, 100, -70], [24, 78, -20], [34, 62, -80], [48, 46, -10], [62, 36, -70], [80, 26, 0], [96, 20, -60],
          ].map(([x, y, r]) => (
            <path key={x} d="M0 0q8-12 22-6-6 14-22 6z" transform={`translate(${x} ${y}) rotate(${r})`} fill="var(--green)" {...pen} strokeWidth={1.6} />
          ))}
        </g>
      ))}
      <g transform="translate(6 92)">
        <Profile />
      </g>
      <g transform="translate(334 92) scale(-1 1)">
        <Profile bride />
      </g>
      {/* shared garland */}
      <path d="M100 284q70 62 140 0" fill="none" stroke={INK} strokeWidth="17" strokeLinecap="round" strokeDasharray=".1 15" />
      <path d="M100 284q70 62 140 0" fill="none" stroke="var(--pink)" strokeWidth="13" strokeLinecap="round" strokeDasharray=".1 15" />
      {/* pond */}
      <path d="M0 354h340v46H0z" fill="var(--blue)" {...pen} />
      <path d="M4 364q10-8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0M4 392q10-8 20 0t20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0 20 0" fill="none" {...pen} strokeWidth={1.4} />
      <g transform="translate(66 366)">
        <svg width="54" height="26" viewBox="0 0 90 44" style={{ width: 54, height: 26 }}>
          <Fish />
        </svg>
      </g>
      <g transform="translate(274 366) scale(-1 1)">
        <svg width="54" height="26" viewBox="0 0 90 44" style={{ width: 54, height: 26 }}>
          <Fish />
        </svg>
      </g>
    </svg>
  )
}

export default function Madhubani({ lang }: { lang: Lang }) {
  const [coloured, setColoured] = useState(false)
  return (
    <div className={`design t-madhubani ${coloured ? 'coloured' : ''}`}>
      <header className="wall">
        <h1>
          {couple.groom[lang]} <small>{words.and[lang]}</small> {couple.bride[lang]}
        </h1>
        <button className="painting" onClick={() => setColoured((c) => !c)} aria-pressed={coloured} aria-label={t.colour[lang]}>
          <Painting />
        </button>
        <p className="paint-hint">{(coloured ? t.again : t.colour)[lang]}</p>
      </header>

      <section className="mb-invite">
        <p>{words.inviteLine[lang]}</p>
        <p className="parents">{couple.groomParents[lang]}</p>
        <p className="parents">{couple.brideParents[lang]}</p>
      </section>

      <section className="murals">
        <h2>{t.events[lang]}</h2>
        <ol>
          {events.map((e) => (
            <li key={e.id} className={`mural mural-${e.id}`}>
              <div className="mural-art">
                <EventDoodle id={e.id} />
              </div>
              <div className="mural-text">
                <h3>{e.name[lang]}</h3>
                <p>{e.about[lang]}</p>
                <p className="mural-when">
                  {e.date[lang]}, {e.time[lang]}
                </p>
                <p>{e.venue[lang]}</p>
                <Directions event={e} lang={lang} />
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className="pond">
        <div className="fish-row" aria-hidden="true">
          <Fish />
          <Fish />
          <Fish />
        </div>
        <Countdown lang={lang} title={t.countdown} />
      </section>
      <Wishes lang={lang} title={t.wishes} />
      <Rsvp lang={lang} />
    </div>
  )
}
