/* Design 13: the groom rides through every function, from morning to the night of the barat. */
import { useRef, type CSSProperties } from 'react'
import '@fontsource/khand/500.css'
import '@fontsource/khand/700.css'
import '@fontsource/ranga/700.css'
import './journey.css'
import { couple, events, journeyWords as t, words, type Lang } from '../details'
import { Bride, EventDoodle } from '../components/Doodles'
import { Dancer, GroomOnHorse } from '../components/Procession'
import { Countdown, Directions, Rsvp, Wishes } from '../components/Sections'
import { Player, useAutoPlay, useDhol, useSceneFrame } from '../motion/helpers'

/** Sky colours on the way: [place on the road, top, bottom] */
const SKY: [number, string, string][] = [
  [0, '#62BFE8', '#FFE3A3'],
  [0.24, '#2F9FDD', '#BDEBF8'],
  [0.46, '#F29A3A', '#FFE07F'],
  [0.62, '#B92B68', '#FF9446'],
  [0.76, '#231A66', '#8A3286'],
  [1, '#0A0D38', '#35207A'],
]

function mixColour(a: string, b: string, k: number) {
  const parts = [1, 3, 5].map((i) => {
    const from = parseInt(a.slice(i, i + 2), 16)
    return Math.round(from + (parseInt(b.slice(i, i + 2), 16) - from) * k)
  })
  return `rgb(${parts.join()})`
}

function skyAt(p: number) {
  const next = Math.max(1, SKY.findIndex(([at]) => at >= p))
  const [a, b] = [SKY[next - 1], SKY[next]]
  const k = (p - a[0]) / (b[0] - a[0])
  return [mixColour(a[1], b[1], k), mixColour(a[2], b[2], k)]
}

/** Tent colours: cloth, text, roof stripes */
const TENTS = [
  ['#8F0D24', '#FFF3D6', '#FFC21A', '#D3122E'],
  ['#FFD23F', '#6E0F1E', '#FF8A1F', '#FFF3D6'],
  ['#0B5A37', '#FFF3D6', '#8CC63E', '#FFC21A'],
  ['#FF7A45', '#3A0710', '#D3122E', '#FFC21A'],
  ['#4A1577', '#FFF3D6', '#EC2A7B', '#FFC21A'],
]

/** Old city houses. Windows light up when --night grows. */
function Houses() {
  const homes = [
    [0, 120, 150, '#D9705A'],
    [120, 90, 210, '#E8A04C'],
    [210, 130, 130, '#5BA79B'],
    [340, 80, 240, '#C95C7B'],
    [420, 120, 170, '#E3BE5A'],
    [540, 100, 220, '#7E8FC9'],
    [640, 160, 140, '#D9705A'],
  ] as const
  return (
    <svg viewBox="0 0 800 280" preserveAspectRatio="none" aria-hidden="true">
      {homes.map(([x, w, h, fill], i) => (
        <g key={x}>
          <path d={i % 2 ? `M${x} 280V${280 - h}q${w / 2}-60 ${w} 0V280z` : `M${x} 280V${280 - h}h${w}V280z`} fill={fill} />
          <path d={`M${x - 3} ${280 - h}h${w + 6}`} stroke="#3A0710" strokeWidth="5" opacity=".5" />
          {Array.from({ length: Math.floor(h / 52) }, (_, row) =>
            [0.2, 0.6].map((c) => {
              const d = `M${x + w * c} ${280 - h + 50 + row * 48}v-14q${w * 0.1}-18 ${w * 0.2} 0v14z`
              return (
                <g key={`${row}${c}`}>
                  <path d={d} fill="#3A0710" opacity=".55" />
                  <path d={d} fill="#FFE07A" className="lit" />
                </g>
              )
            }),
          )}
        </g>
      ))}
    </svg>
  )
}

function Palace() {
  return (
    <svg viewBox="0 0 900 260" preserveAspectRatio="none" aria-hidden="true">
      <path d="M0 260V190Q90 120 190 176 260 110 330 168V120q0-40 26-48V56l4-16 4 16v16q26 8 26 48v24h40v-50q0-52 40-64V8l5-8 5 8v22q40 12 40 64v50h40v-24q0-40 26-48V56l4-16 4 16v16q26 8 26 48v48q70-58 150 0 70-48 130 22v70z" fill="currentColor" />
    </svg>
  )
}

const firework = ['#FFC21A', '#EC2A7B', '#7BE0C3', '#FF7A45', '#FFF3D6']

export default function Journey({ lang }: { lang: Lang }) {
  const scene = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const road = useRef<HTMLDivElement>(null)
  const before = useRef(-1)
  const auto = useAutoPlay(scene, 50)
  const dhol = useDhol(scene)

  useSceneFrame(scene, (p) => {
    const box = stage.current
    if (!box || !road.current) return
    const total = road.current.scrollWidth - box.clientWidth
    const x = p * total
    if (x === before.current) return
    before.current = x
    const [top, bottom] = skyAt(p)
    const night = Math.min(1, Math.max(0, (p - 0.6) / 0.16))
    const set = (name: string, value: string | number) => box.style.setProperty(name, String(value))
    set('--x', `${-x}px`)
    set('--far', `${-x * 0.18}px`)
    set('--mid', `${-x * 0.45}px`)
    set('--near', `${-x * 1.5}px`)
    set('--sky', top)
    set('--low', bottom)
    set('--night', night)
    set('--day', p)
    // Legs only move while the road moves
    set('--walk', Math.sin(x / 17))
    set('--hop', Math.abs(Math.sin(x / 17)))
    box.classList.toggle('arrived', p > 0.93)
  })

  const [first, last] = [events[0], events[events.length - 1]]

  return (
    <div className="design wide t-journey">
      <div className="ride" ref={scene}>
        <div className="ride-stage" ref={stage}>
          <div className="stars" />
          <i className="sun" />
          <i className="moon" />
          <div className="fireworks" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5].map((n) => (
              <svg key={n} viewBox="-50 -50 100 100" style={{ '--n': n } as CSSProperties}>
                {Array.from({ length: 14 }, (_, i) => (
                  <path key={i} d="M0-14V-46" transform={`rotate(${(i * 360) / 14})`} stroke={firework[n % 5]} strokeWidth="3.5" strokeLinecap="round" strokeDasharray="10 6 3 6" />
                ))}
              </svg>
            ))}
          </div>
          <div className="layer far">
            <Palace />
            <Palace />
            <Palace />
          </div>
          <div className="layer mid">
            <Houses />
            <Houses />
            <Houses />
            <Houses />
          </div>

          <div className="road" ref={road}>
            <div className="stop stop-start">
              <p className="start-line">{t.start[lang]}</p>
              <h1>
                <span>{couple.groom[lang]}</span> <small>{words.and[lang]}</small> <span>{couple.bride[lang]}</span>
              </h1>
              <p className="start-date">
                {first.date[lang].split(' ')[0]} + {last.date[lang]}
              </p>
              <p>{t.hint[lang]}</p>
            </div>
            {events.map((e, i) => {
              const [cloth, ink, a, b] = TENTS[i]
              return (
                <div className="stop" key={e.id}>
                  <div className="tent" style={{ '--cloth': cloth, '--ink': ink, '--a': a, '--b': b } as CSSProperties}>
                    <div className="tent-roof" />
                    <div className="tent-cloth">
                      <h2>{e.name[lang]}</h2>
                      <p className="tent-date">{e.date[lang]}</p>
                      <p>{e.time[lang]}</p>
                      <p>{e.about[lang]}</p>
                      <EventDoodle id={e.id} />
                    </div>
                  </div>
                  <span className="lamp" />
                </div>
              )
            })}
            <div className="stop stop-end">
              <div className="end-text">
                <p>{t.end[lang]}</p>
                <h2>
                  {couple.groom[lang]} <small>{words.and[lang]}</small> {couple.bride[lang]}
                </h2>
                <p>{last.date[lang]}</p>
              </div>
              <div className="bride-wait">
                <svg viewBox="0 0 200 60" aria-hidden="true">
                  <path d="M6 56Q100-46 194 56z" fill="#D3122E" stroke="#3A0710" strokeWidth="4" />
                  <path d="M6 54q12 18 24 0 12 18 23 0 12 18 24 0 12 18 23 0 12 18 24 0 12 18 23 0 12 18 24 0 12 18 23 0z" fill="#FFC21A" stroke="#3A0710" strokeWidth="3" />
                </svg>
                <svg className="bride" viewBox="14 0 132 262" aria-hidden="true">
                  <Bride />
                </svg>
              </div>
            </div>
          </div>

          <div className="procession" aria-hidden="true">
            <Dancer kurta="#0E7C6B" safa="#FFC21A" />
            <GroomOnHorse />
            <Dancer kurta="#FF8A1F" safa="#EC2A7B" dhol late />
            <Dancer kurta="#4A6FD4" safa="#D3122E" />
          </div>
          <div className="layer near" aria-hidden="true">
            {[0, 1, 2, 3, 4, 5, 6].map((n) => (
              <i key={n} />
            ))}
          </div>
          <Player lang={lang} playing={auto.playing} onPlay={auto.toggle} sound={dhol.on} onSound={dhol.toggle} />
        </div>
      </div>

      <section className="journey-plan">
        <h2>{words.eventsTitle[lang]}</h2>
        <p>{words.inviteLine[lang]}</p>
        <p>{couple.groomParents[lang]}</p>
        <p>{couple.brideParents[lang]}</p>
        <table>
          <tbody>
            {events.map((e) => (
              <tr key={e.id}>
                <th scope="row">{e.name[lang]}</th>
                <td>
                  <b>{e.date[lang]}</b>
                  <br />
                  {e.time[lang]}
                  <br />
                  {e.venue[lang]}
                  <Directions event={e} lang={lang} />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
      <section className="journey-count">
        <Countdown lang={lang} />
      </section>
      <Wishes lang={lang} />
      <Rsvp lang={lang} />
    </div>
  )
}
