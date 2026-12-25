/* Design 11: a 30 second title film. Every cut lands on the dhol beat. */
import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/900.css'
import './reel.css'
import { couple, events, motionWords, reelWords as t, words, type EventId, type Lang } from '../details'
import { Bride, Couple, Diya, Elephant, EventDoodle, Groom } from '../components/Doodles'
import { Countdown, Directions, Rsvp, Wishes } from '../components/Sections'
import { startDhol } from '../motion/dhol'
import { letters, PlayIcon, SoundIcon } from '../motion/helpers'

/** Scene name and the second it starts. One beat is half a second. */
const scenes = [
  ['open', 0],
  ['groom', 2],
  ['bride', 5],
  ['weds', 8],
  ['dates', 11],
  ['tikka', 13.5],
  ['haldi', 16],
  ['mehndi', 18.5],
  ['mandha', 21],
  ['barat', 23.5],
  ['end', 26.5],
] as const
const END = 30
type Scene = (typeof scenes)[number][0]
const at = (name: Scene) => scenes.find((s) => s[0] === name)![1]

function Letters({ text, className = '' }: { text: string; className?: string }) {
  return (
    <span className={`letters ${className}`} aria-label={text} role="text">
      {letters(text).map((l, i) => (
        <span key={i} className="letter" aria-hidden="true">
          {l}
        </span>
      ))}
    </span>
  )
}

function Figure({ who }: { who: 'groom' | 'bride' }) {
  return <svg viewBox="14 0 132 262">{who === 'groom' ? <Groom /> : <Bride />}</svg>
}

const petalColours = ['#FFC21A', '#FF5A1F', '#FFF3D6', '#FF4F93', '#19B8A6']

function build(root: HTMLElement) {
  const q = gsap.utils.selector(root)
  const tl = gsap.timeline({ paused: true, defaults: { ease: 'power3.out' } })
  const H = () => innerHeight

  scenes.forEach(([name, start], i) => {
    tl.addLabel(name, start)
    tl.set(q(`.sc-${name}`), { autoAlpha: 1 }, start)
    // The old scene stays under the new one until the cut is finished
    if (i > 0) tl.set(q(`.sc-${scenes[i - 1][0]}`), { autoAlpha: 0 }, start + 0.7)
  })
  const circle = (name: Scene, where = '50% 50%') =>
    tl.fromTo(q(`.sc-${name}`), { clipPath: `circle(0% at ${where})` }, { clipPath: `circle(150% at ${where})`, duration: 0.7, ease: 'power2.in' }, at(name))
  const cut = (name: Scene, from: string) =>
    tl.fromTo(q(`.sc-${name}`), { clipPath: from }, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.5, ease: 'expo.inOut' }, at(name))

  // 1. A bindi drops, bounces on the beat and fills the screen
  tl.fromTo(q('.dot'), { y: () => -H() * 0.7 }, { y: 0, duration: 0.5, ease: 'power2.in' }, 0)
    .to(q('.dot'), { scaleY: 0.6, scaleX: 1.3, duration: 0.1, yoyo: true, repeat: 1 }, 0.5)
    .to(q('.dot'), { y: () => -H() * 0.18, duration: 0.24, yoyo: true, repeat: 1, ease: 'power2.out' }, 0.55)
    .to(q('.dot'), { scaleY: 0.7, scaleX: 1.2, duration: 0.08, yoyo: true, repeat: 1 }, 1.02)
    .fromTo(q('.ripple'), { scale: 0.4, opacity: 1 }, { scale: 6, opacity: 0, duration: 1.1, stagger: 0.5 }, 0.5)
    .fromTo(q('.hello .letter'), { opacity: 0, y: 40 }, { opacity: 1, y: 0, duration: 0.3, stagger: 0.025 }, 0.55)

  // 2. Groom
  circle('groom')
  tl.fromTo(q('.sc-groom .ring'), { scale: 0 }, { scale: 1, duration: 1.2, stagger: 0.12, ease: 'expo.out' }, 2.2)
    .fromTo(q('.sc-groom .letter'), { y: (i: number) => (i % 2 ? 1 : -1) * H() * 0.6, rotation: (i) => (i % 2 ? 40 : -40) }, { y: 0, rotation: 0, duration: 0.55, stagger: 0.125, ease: 'back.out(1.9)' }, 2.4)
    .fromTo(q('.sc-groom .figure'), { yPercent: 115 }, { yPercent: 0, duration: 0.7, ease: 'back.out(1.5)' }, 3)
    .to(q('.sc-groom .figure'), { rotation: 5, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 3.75)
    .to(q('.sc-groom .letter'), { scaleY: 1.45, duration: 0.25, stagger: 0.06, yoyo: true, repeat: 1, ease: 'power2.inOut' }, 3.9)

  // 3. Bride
  tl.fromTo(q('.stripe'), { scaleY: 0 }, { scaleY: 1, duration: 0.45, stagger: 0.06, ease: 'expo.inOut' }, 5)
  tl.fromTo(q('.sc-bride .flower'), { scale: 0, rotation: -180 }, { scale: 1, rotation: 90, duration: 2.6, stagger: 0.08, ease: 'expo.out' }, 5.4)
    .fromTo(q('.sc-bride .letter'), { xPercent: 260, rotation: 180, opacity: 0 }, { xPercent: 0, rotation: 0, opacity: 1, duration: 0.6, stagger: 0.09, ease: 'back.out(1.4)' }, 5.4)
    .fromTo(q('.sc-bride .figure'), { yPercent: 115 }, { yPercent: 0, duration: 0.7, ease: 'back.out(1.5)' }, 6)
    .to(q('.sc-bride .figure'), { rotation: -5, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 6.75)
    .to(q('.sc-bride .letter'), { y: -26, duration: 0.2, stagger: 0.05, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 6.9)

  // 4. The two halves meet
  tl.fromTo(q('.half-left'), { xPercent: -101 }, { xPercent: 0, duration: 0.5, ease: 'power4.in' }, 8)
    .fromTo(q('.half-right'), { xPercent: 101 }, { xPercent: 0, duration: 0.5, ease: 'power4.in' }, 8)
    .fromTo(q('.sc-weds .shake'), { x: -14 }, { x: 0, duration: 0.6, ease: 'elastic.out(1.6, .18)' }, 8.5)
    .fromTo(q('.half-left .figure'), { xPercent: -30 }, { xPercent: 0, duration: 0.6 }, 8.5)
    .fromTo(q('.half-right .figure'), { xPercent: 30 }, { xPercent: 0, duration: 0.6 }, 8.5)
    .fromTo(q('.stamp'), { scale: 5, opacity: 0, rotation: -30 }, { scale: 1, opacity: 1, rotation: -7, duration: 0.35, ease: 'power4.in' }, 9)
    .fromTo(q('.weds-name'), { yPercent: (i) => (i ? 160 : -160), opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, stagger: 0.12, ease: 'back.out(1.6)' }, 9.4)
    .fromTo(q('.confetti i'), { x: 0, y: 0, scale: 0 }, { x: (i) => Math.cos(i * 2.4) * (0.2 + (i % 7) / 9) * innerWidth * 0.62, y: (i) => Math.sin(i * 2.4) * (0.2 + (i % 5) / 7) * H() * 0.5, scale: 1, rotation: (i) => i * 97, duration: 0.8, ease: 'expo.out' }, 9.3)
    .to(q('.confetti i'), { y: `+=${H() * 0.7}`, rotation: '+=400', opacity: 0, duration: 1.2, ease: 'power1.in' }, 10)
    .to(q('.stamp'), { scale: 1.12, duration: 0.25, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 10)

  // 5. Dates spin like a counter
  cut('dates', 'inset(0% 50% 0% 50%)')
  tl.fromTo(q('.reel-strip'), { yPercent: 0 }, { yPercent: (i, el: HTMLElement) => (-100 * (el.children.length - 1)) / el.children.length, duration: 1.2, stagger: 0.25, ease: 'expo.inOut' }, 11.2)
    .fromTo(q('.month .letter'), { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.4, stagger: 0.03 }, 12)
    .fromTo(q('.save'), { scaleX: 0 }, { scaleX: 1, duration: 0.4, ease: 'expo.out' }, 12.4)

  // Every function: name flies in, facts follow
  for (const id of ['tikka', 'haldi', 'mehndi', 'mandha', 'barat'] as const) {
    const s = at(id)
    tl.fromTo(q(`.sc-${id} h2 .letter`), { yPercent: 130, rotation: 14 }, { yPercent: 0, rotation: 0, duration: 0.5, stagger: 0.05, ease: 'back.out(1.8)' }, s + 0.45)
      .fromTo(q(`.sc-${id} .fact`), { x: -50, opacity: 0 }, { x: 0, opacity: 1, duration: 0.4, stagger: 0.12 }, s + 0.8)
  }

  // 6. Tikka: the tilak is drawn, rice lands on it
  circle('tikka', '50% 100%')
  tl.fromTo(q('.brow'), { y: () => H() * 0.5 }, { y: 0, duration: 0.6 }, 13.6)
    .fromTo(q('.tilak'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.5, ease: 'power2.inOut' }, 14)
    .fromTo(q('.rice'), { scale: 0, y: -160 }, { scale: 1, y: 0, duration: 0.35, stagger: 0.04, ease: 'bounce.out' }, 14.5)

  // 7. Haldi: splashes until everything is yellow
  tl.fromTo(q('.splat'), { scale: 0 }, { scale: 1, duration: 0.45, stagger: 0.055, ease: 'back.out(1.6)' }, 16)
    .fromTo(q('.sc-haldi .art'), { scale: 0, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.6, ease: 'elastic.out(1, .5)' }, 16.7)
    .to(q('.sc-haldi .art'), { y: -18, duration: 0.25, yoyo: true, repeat: 3, ease: 'sine.inOut' }, 17.4)

  // 8. Mehndi: the pattern draws itself
  circle('mehndi')
  tl.fromTo(q('.henna path, .henna circle'), { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 1.1, stagger: 0.012, ease: 'power1.inOut' }, 18.7)
    .fromTo(q('.henna'), { rotation: -70 }, { rotation: 20, duration: 2.6, ease: 'power2.out' }, 18.5)
    .fromTo(q('.sc-mehndi .art'), { scale: 0 }, { scale: 1, duration: 0.5, ease: 'back.out(2)' }, 19.3)

  // 9. Mandha: poles rise, the roof drops
  cut('mandha', 'inset(0% 0% 100% 0%)')
  tl.fromTo(q('.pole'), { scaleY: 0 }, { scaleY: 1, duration: 0.4, stagger: 0.08, ease: 'back.out(1.6)' }, 21.3)
    .fromTo(q('.roof-top'), { y: () => -H() * 0.7 }, { y: 0, duration: 0.55, ease: 'bounce.out' }, 21.7)
    .fromTo(q('.garland'), { scaleY: 0 }, { scaleY: 1, duration: 0.5, stagger: 0.05, ease: 'elastic.out(1, .45)' }, 22.1)
    .fromTo(q('.sc-mandha .fire'), { scale: 0 }, { scale: 1, duration: 0.4, ease: 'back.out(3)' }, 22.3)

  // 10. Barat: lights, dhol and elephants on the beat
  cut('barat', 'inset(50% 0% 50% 0%)')
  tl.fromTo(q('.beam'), { rotation: (i) => -38 + i * 14 }, { rotation: (i) => 38 - i * 14, duration: 1.5, yoyo: true, repeat: 1, ease: 'sine.inOut' }, 23.5)
    .fromTo(q('.sc-barat .art'), { scale: 0 }, { scale: 1, duration: 0.4, ease: 'back.out(2.4)' }, 23.9)
    .to(q('.sc-barat .art'), { scale: 1.2, rotation: 6, duration: 0.125, yoyo: true, repeat: 9, ease: 'power1.inOut' }, 24.4)
    .fromTo(q('.walk'), { xPercent: 0, x: () => innerWidth }, { x: () => -innerWidth * 0.75, duration: 3, ease: 'none' }, 23.7)
    .fromTo(q('.flash'), { opacity: 0 }, { opacity: 0.25, duration: 0.08, yoyo: true, repeat: 5, repeatDelay: 0.34 }, 24.5)

  // 11. Last picture
  circle('end')
  tl.fromTo(q('.wheel'), { rotation: -140, scale: 0.2 }, { rotation: 0, scale: 1, duration: 1.4, ease: 'expo.out' }, 26.6)
    .fromTo(q('.sc-end .pair'), { yPercent: 120 }, { yPercent: 0, duration: 0.7, ease: 'back.out(1.4)' }, 27.2)
    .fromTo(q('.sc-end h1 > *'), { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, stagger: 0.14, ease: 'back.out(1.7)' }, 27.5)
    .fromTo(q('.sc-end .after'), { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.4, stagger: 0.12 }, 28.4)
    .to(q('.wheel'), { rotation: 30, duration: 1.6, ease: 'none' }, 28.4)
  return tl
}

const splats = [
  [12, 14, 46], [82, 10, 52], [50, 34, 60], [8, 52, 56], [94, 46, 58], [30, 74, 62], [76, 78, 66], [52, 100, 70], [4, 96, 60], [100, 104, 60], [50, 4, 60], [50, 60, 74],
]

export default function Reel({ lang }: { lang: Lang }) {
  const stage = useRef<HTMLDivElement>(null)
  const film = useRef<gsap.core.Timeline>(null)
  const [begun, setBegun] = useState(false)
  const [playing, setPlaying] = useState(false)
  const [sound, setSound] = useState(false)
  const [ended, setEnded] = useState(false)
  // Changes when the guest jumps to another scene, so the music lines up again
  const [jump, setJump] = useState(0)
  const bars = useRef<(HTMLElement | null)[]>([])

  // The film is rebuilt when the language changes, and carries on from the same second
  useLayoutEffect(() => {
    const before = film.current?.time() ?? 0
    let tl: gsap.core.Timeline | undefined
    const context = gsap.context(() => {
      tl = build(stage.current!)
      tl.eventCallback('onUpdate', () => {
        const now = tl!.time()
        bars.current.forEach((bar, i) => {
          if (!bar) return
          const start = scenes[i][1]
          const length = (scenes[i + 1]?.[1] ?? END) - start
          bar.style.transform = `scaleX(${Math.min(1, Math.max(0, (now - start) / length))})`
        })
      })
      tl.eventCallback('onComplete', () => {
        setPlaying(false)
        setEnded(true)
      })
      tl.time(before)
      film.current = tl
    }, stage)
    return () => context.revert()
  }, [lang])

  useEffect(() => {
    if (playing) film.current?.play()
    else film.current?.pause()
  }, [playing, lang])

  useEffect(() => {
    if (playing && sound) return startDhol(film.current?.time() ?? 0)
  }, [playing, sound, jump])

  // Pause when the guest scrolls away or changes tab
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => !e.isIntersecting && setPlaying(false), { threshold: 0.35 })
    seen.observe(stage.current!)
    const hide = () => document.hidden && setPlaying(false)
    document.addEventListener('visibilitychange', hide)
    return () => {
      seen.disconnect()
      document.removeEventListener('visibilitychange', hide)
    }
  }, [])

  function go(time: number) {
    film.current?.time(time)
    setEnded(false)
    setBegun(true)
    setPlaying(true)
    setJump((j) => j + 1)
  }

  const [first, last] = [events[0], events[events.length - 1]]
  const dayOf = (text: string) => text.split(' ')[0]
  const monthOf = (text: string) => text.split(' ').slice(1).join(' ')

  const eventText = (id: EventId) => {
    const e = events.find((x) => x.id === id)!
    return (
      <div className="event-text">
        <h2>
          <Letters text={e.name[lang]} />
        </h2>
        <p className="fact fact-date">{e.date[lang]}</p>
        <p className="fact">{e.time[lang]}</p>
        <p className="fact">{e.about[lang]}</p>
      </div>
    )
  }

  return (
    <div className="design wide t-reel">
      <div className="film" ref={stage}>
        <div className="scene sc-open">
          <i className="ripple" />
          <i className="ripple" />
          <i className="dot" />
          <p className="hello">
            {t.hello[lang].split(' ').map((w, i) => (
              <Letters key={i} text={w} />
            ))}
          </p>
        </div>

        <div className="scene sc-groom">
          {[0, 1, 2, 3].map((i) => (
            <i key={i} className="ring" style={{ '--i': i } as React.CSSProperties} />
          ))}
          <Letters text={couple.groom[lang]} className="big-name" />
          <div className="figure">
            <Figure who="groom" />
          </div>
        </div>

        <div className="scene sc-bride">
          <div className="stripes">
            {[0, 1, 2, 3, 4].map((i) => (
              <i key={i} className="stripe" />
            ))}
          </div>
          {[0, 1, 2, 3, 4].map((i) => (
            <svg key={i} className={`flower f${i}`} viewBox="-50 -50 100 100" aria-hidden="true">
              {Array.from({ length: 10 }, (_, n) => (
                <ellipse key={n} cx="0" cy="-30" rx="11" ry="20" transform={`rotate(${n * 36})`} fill={petalColours[i]} />
              ))}
              <circle r="14" fill="#7A0036" />
            </svg>
          ))}
          <Letters text={couple.bride[lang]} className="big-name" />
          <div className="figure">
            <Figure who="bride" />
          </div>
        </div>

        <div className="scene sc-weds">
          <div className="shake">
            <div className="half half-left">
              <div className="figure">
                <Figure who="groom" />
              </div>
            </div>
            <div className="half half-right">
              <div className="figure">
                <Figure who="bride" />
              </div>
            </div>
          </div>
          <div className="confetti" aria-hidden="true">
            {Array.from({ length: 44 }, (_, i) => (
              <i key={i} style={{ background: petalColours[i % 5] }} />
            ))}
          </div>
          <div className="weds-lockup">
            <b className="weds-name">{couple.groom[lang]}</b>
            <b className="stamp">{words.and[lang]}</b>
            <b className="weds-name">{couple.bride[lang]}</b>
          </div>
        </div>

        <div className="scene sc-dates">
          <div className="counters">
            {[first, last].map((e, i) => (
              <div key={i} className="counter">
                <div className="reel-strip">
                  {[31, 4, 22, 17, 28, 6, 13].map((n) => (
                    <span key={n} aria-hidden="true">
                      {n}
                    </span>
                  ))}
                  <span>{dayOf(e.date[lang])}</span>
                </div>
              </div>
            ))}
          </div>
          <p className="month">
            {monthOf(last.date[lang])
              .split(' ')
              .map((w) => (
                <Letters key={w} text={w} />
              ))}
          </p>
          <p className="save">{t.save[lang]}</p>
        </div>

        <div className="scene sc-tikka">
          <svg className="brow art-wide" viewBox="0 0 400 400" aria-hidden="true">
            <circle cx="200" cy="260" r="190" fill="#F2B98C" />
            <path d="M60 300q50-34 104-6M236 294q54-28 104 6" fill="none" stroke="#3A0710" strokeWidth="15" strokeLinecap="round" />
            <path className="tilak" pathLength="1" d="M200 280V118" fill="none" stroke="#D3122E" strokeWidth="36" strokeLinecap="round" />
            {[[186, 262], [212, 246], [190, 224], [208, 204], [194, 182], [210, 164], [196, 146]].map(([x, y], i) => (
              <ellipse key={i} className="rice" cx={x} cy={y} rx="4.5" ry="10" fill="#FFF8E6" transform={`rotate(${i * 47} ${x} ${y})`} />
            ))}
          </svg>
          {eventText('tikka')}
        </div>

        <div className="scene sc-haldi">
          {splats.map(([x, y, size], i) => (
            <i key={i} className="splat" style={{ left: `${x}%`, top: `${y}%`, '--s': size, background: i % 3 ? '#FFC21A' : '#FFD75E' } as React.CSSProperties} />
          ))}
          <div className="art">
            <EventDoodle id="haldi" />
          </div>
          {eventText('haldi')}
        </div>

        <div className="scene sc-mehndi">
          <svg className="henna art-wide" viewBox="-200 -200 400 400" aria-hidden="true">
            {[60, 100, 146, 190].map((r) => (
              <circle key={r} pathLength="1" r={r} />
            ))}
            {[
              [12, 60, 40, 9],
              [16, 100, 46, 11],
              [24, 146, 44, 11],
            ].map(([n, r, h, w]) =>
              Array.from({ length: n }, (_, i) => (
                <path key={`${n}-${i}`} pathLength="1" d={`M0 ${-r}q${-w * 1.6} ${-h * 0.55} 0 ${-h}q${w * 1.6} ${h * 0.45} 0 ${h}M0 ${-r - 8}v${-h * 0.45}`} transform={`rotate(${(i * 360) / n})`} />
              )),
            )}
          </svg>
          <div className="art">
            <EventDoodle id="mehndi" />
          </div>
          {eventText('mehndi')}
        </div>

        <div className="scene sc-mandha">
          <div className="mandap" aria-hidden="true">
            <div className="roof-top">
              <svg viewBox="0 0 400 130">
                <path d="M200 0L396 96H4z" fill="#D3122E" stroke="#3A0710" strokeWidth="5" strokeLinejoin="round" />
                <path d="M200 0L262 96H138z" fill="#FFC21A" stroke="#3A0710" strokeWidth="5" strokeLinejoin="round" />
                {Array.from({ length: 14 }, (_, i) => (
                  <path key={i} d={`M${4 + i * 28} 96a14 22 0 0 0 28 0z`} fill={i % 2 ? '#FFC21A' : '#0E7C6B'} stroke="#3A0710" strokeWidth="4" />
                ))}
              </svg>
            </div>
            <i className="pole" />
            <i className="pole" />
            <i className="pole" />
            <i className="pole" />
            {[16, 28, 40, 52, 64, 76].map((x) => (
              <i key={x} className="garland" style={{ left: `${x}%` }} />
            ))}
            <div className="fire">
              <Diya />
            </div>
          </div>
          {eventText('mandha')}
        </div>

        <div className="scene sc-barat">
          {[0, 1, 2, 3].map((i) => (
            <i key={i} className={`beam b${i}`} />
          ))}
          <i className="flash" />
          <div className="art">
            <EventDoodle id="barat" />
          </div>
          {eventText('barat')}
          <div className="walk" aria-hidden="true">
            <Elephant />
            <Elephant />
            <Elephant />
          </div>
        </div>

        <div className="scene sc-end">
          <svg className="wheel" viewBox="-200 -200 400 400" aria-hidden="true">
            {Array.from({ length: 24 }, (_, i) => (
              <path key={i} d="M0-110Q-26-160 0-196 26-160 0-110z" transform={`rotate(${i * 15})`} fill={i % 2 ? '#FFC21A' : '#FF5A1F'} />
            ))}
            {Array.from({ length: 16 }, (_, i) => (
              <circle key={i} cy="-98" r="9" transform={`rotate(${i * 22.5})`} fill="#FFF3D6" />
            ))}
          </svg>
          <h1>
            <span>{couple.groom[lang]}</span>
            <small>{words.and[lang]}</small>
            <span>{couple.bride[lang]}</span>
          </h1>
          <div className="pair">
            <Couple />
          </div>
          <p className="after end-date">
            {dayOf(first.date[lang])} + {last.date[lang]}
          </p>
          <p className="after">{t.end[lang]}</p>
        </div>

        {!begun && (
          <div className="poster">
            <p>
              <b>{couple.groom[lang]}</b>
              <i>{words.and[lang]}</i>
              <b>{couple.bride[lang]}</b>
            </p>
            <Couple />
          </div>
        )}
        {!begun && (
          <div className="begin">
            <button className="btn" onClick={() => (setSound(true), go(0))}>
              <PlayIcon playing={false} /> {t.withMusic[lang]}
            </button>
            <button className="btn btn-quiet" onClick={() => go(0)}>
              {t.silent[lang]}
            </button>
          </div>
        )}

        {ended && (
          <div className="begin after-film">
            <button className="btn" onClick={() => document.getElementById('rsvp')?.scrollIntoView()}>
              {motionWords.replyNow[lang]}
            </button>
            <button className="btn btn-quiet" onClick={() => go(0)}>
              {t.again[lang]}
            </button>
          </div>
        )}

        {begun && (
          <div className="film-controls">
            <div className="segments">
              {scenes.map(([name, start], i) => (
                <button key={name} onClick={() => go(start)} aria-label={`${i + 1}/${scenes.length}`}>
                  <i ref={(el) => void (bars.current[i] = el)} />
                </button>
              ))}
            </div>
            <div className="film-buttons">
              <button onClick={() => (ended ? go(0) : setPlaying((p) => !p))} aria-label={(playing ? motionWords.pause : motionWords.play)[lang]}>
                <PlayIcon playing={playing} />
              </button>
              <button onClick={() => setSound((s) => !s)} aria-label={(sound ? motionWords.soundOff : motionWords.soundOn)[lang]}>
                <SoundIcon on={sound} />
              </button>
            </div>
          </div>
        )}
      </div>

      <section className="reel-plan">
        <h2>{t.plan[lang]}</h2>
        <p>{words.inviteLine[lang]}</p>
        <ol>
          {events.map((e) => (
            <li key={e.id} className={`plan-${e.id}`}>
              <EventDoodle id={e.id} />
              <div>
                <h3>{e.name[lang]}</h3>
                <p>
                  <b>{e.date[lang]}</b>
                </p>
                <p>{e.time[lang]}</p>
                <p>{e.venue[lang]}</p>
                <Directions event={e} lang={lang} />
              </div>
            </li>
          ))}
        </ol>
        <p>{couple.groomParents[lang]}</p>
        <p>{couple.brideParents[lang]}</p>
      </section>
      <section className="reel-count">
        <Countdown lang={lang} />
      </section>
      <Wishes lang={lang} />
      <Rsvp lang={lang} />
    </div>
  )
}
