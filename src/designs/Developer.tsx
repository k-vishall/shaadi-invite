/* Design 14: the wedding typed as code, built in a terminal, then shown as two git branches that merge. */
import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react'
import gsap from 'gsap'
import '@fontsource/fira-code/400.css'
import '@fontsource/fira-code/700.css'
import '@fontsource/poppins/500.css'
import '@fontsource/poppins/900.css'
import './developer.css'
import { couple, devWords as t, events, words, type Lang } from '../details'
import { Bust, Couple, EventDoodle } from '../components/Doodles'
import { Countdown, Directions, Rsvp, Wishes } from '../components/Sections'
import { calmMotion, letters, useAutoPlay, useSceneFrame } from '../motion/helpers'

/** Colours for the code: k = keyword, s = text in quotes, f = function, c = comment */
type Bit = [text: string, kind?: 'k' | 's' | 'f' | 'c']

function codeLines(lang: Lang): Bit[][] {
  return [
    [[t.comment[lang], 'c']],
    [],
    [['const ', 'k'], ['groom = '], [`'${couple.groom[lang]}'`, 's']],
    [['const ', 'k'], ['bride = '], [`'${couple.bride[lang]}'`, 's']],
    [],
    [['async function ', 'k'], ['shaadi', 'f'], ['() {']],
    ...events.map((e): Bit[] => [['  await ', 'k'], [e.id, 'f'], ['('], [`'${e.date[lang]}'`, 's'], [')']]),
    [['  return ', 'k'], ['merge', 'f'], ['(groom, bride)']],
    [['}']],
    [],
    [['shaadi', 'f'], ['().'], ['then', 'f'], ['(dance)']],
  ]
}

function build(root: HTMLElement) {
  const q = gsap.utils.selector(root)
  const chars = q('.ch')
  const tl = gsap.timeline({ paused: true })
  const typing = 6.2
  tl.fromTo(q('.window'), { scale: 0.7, rotationX: 38, y: 120, opacity: 0 }, { scale: 1, rotationX: 0, y: 0, opacity: 1, duration: 0.9, ease: 'expo.out' }, 0)
  // Characters appear one by one. The cursor sits on the newest one.
  const typed = { n: 0 }
  let shown = 0
  tl.fromTo(
    typed,
    { n: 0 },
    {
      n: chars.length,
      duration: typing,
      ease: 'none',
      onUpdate: () => {
        const n = Math.round(typed.n)
        for (let i = Math.min(n, shown); i < Math.max(n, shown); i++) chars[i].classList.toggle('typed', i < n)
        chars[shown - 1]?.classList.remove('cursor')
        chars[n - 1]?.classList.add('cursor')
        shown = n
      },
    },
    0.8,
  )
  const run = typing + 1
  tl.fromTo(q('.run'), { scale: 1 }, { scale: 0.82, duration: 0.12, yoyo: true, repeat: 1 }, run)
    .fromTo(q('.terminal'), { yPercent: 101 }, { yPercent: 0, duration: 0.45, ease: 'expo.out' }, run + 0.2)
    // On a short screen the code moves up, so the terminal does not cover its last lines
    .fromTo(q('pre'), { y: 0 }, { y: () => Math.min(0, q('.window')[0].clientHeight - q('.terminal')[0].offsetHeight - q('pre')[0].offsetTop - q('pre')[0].offsetHeight), duration: 0.45, ease: 'expo.out' }, run + 0.2)
    .fromTo(q('.log'), { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: 0.18, stagger: 0.42 }, run + 0.6)
    .fromTo(q('.bar i'), { scaleX: 0 }, { scaleX: 1, duration: 2.1, ease: 'steps(14)' }, run + 0.7)
    // The finished progress bar grows into the whole screen
    .fromTo(q('.flood'), { clipPath: 'inset(94% 8% 4% 8% round 8px)', autoAlpha: 0 }, { clipPath: 'inset(94% 8% 4% 8% round 8px)', autoAlpha: 1, duration: 0.05 }, run + 2.9)
    .to(q('.flood'), { clipPath: 'inset(0% 0% 0% 0% round 0px)', duration: 0.75, ease: 'expo.inOut' }, run + 2.95)
    // The merge conflict is solved
    .fromTo(q('.mark'), { opacity: 0 }, { opacity: 1, duration: 0.2, stagger: 0.08 }, run + 3.6)
    .fromTo(q('.side-groom .letter'), { xPercent: -300, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.5, stagger: { each: 0.04, from: 'end' }, ease: 'back.out(1.5)' }, run + 3.6)
    .fromTo(q('.side-bride .letter'), { xPercent: 300, opacity: 0 }, { xPercent: 0, opacity: 1, duration: 0.5, stagger: 0.04, ease: 'back.out(1.5)' }, run + 3.8)
    .to(q('.mark'), { opacity: 0, scaleX: 0, duration: 0.35, stagger: 0.05, ease: 'power3.in' }, run + 4.9)
    .fromTo(q('.weds-mark'), { scale: 0, rotation: -90 }, { scale: 1, rotation: -4, duration: 0.6, ease: 'elastic.out(1, .5)' }, run + 5.25)
    .fromTo(q('.flood .pair'), { yPercent: 110 }, { yPercent: 0, duration: 0.7, ease: 'back.out(1.3)' }, run + 5.4)
    .fromTo(q('.flood-date'), { opacity: 0 }, { opacity: 1, duration: 0.4 }, run + 5.9)
  return tl
}

export default function Developer({ lang }: { lang: Lang }) {
  const stage = useRef<HTMLDivElement>(null)
  const graph = useRef<HTMLDivElement>(null)
  const film = useRef<gsap.core.Timeline>(null)
  const [done, setDone] = useState(false)
  const auto = useAutoPlay(graph, 20, false)
  const { setPlaying } = auto

  useLayoutEffect(() => {
    const context = gsap.context(() => {
      const tl = build(stage.current!)
      tl.eventCallback('onComplete', () => {
        setDone(true)
        // Carry on down the page by itself, unless the guest has already moved
        if (scrollY < 40 && !calmMotion()) setPlaying(true)
      })
      film.current = tl
      if (calmMotion()) tl.progress(1)
      else tl.play(0)
    }, stage)
    return () => context.revert()
  }, [lang, setPlaying])

  // Do not keep typing on a hidden page
  useEffect(() => {
    const seen = new IntersectionObserver(([e]) => film.current?.paused(!e.isIntersecting))
    seen.observe(stage.current!)
    return () => seen.disconnect()
  }, [])

  useSceneFrame(graph, (_, el) => {
    const box = el.getBoundingClientRect()
    const reached = Math.min(1, Math.max(0, (innerHeight * 0.72 - box.top) / box.height))
    el.style.setProperty('--reached', String(reached))
    el.querySelectorAll<HTMLElement>('.commit').forEach((c) => {
      c.classList.toggle('on', c.getBoundingClientRect().top < innerHeight * 0.74)
    })
  })

  const last = events[events.length - 1]
  const dates = `${events[0].date[lang].split(' ')[0]} + ${last.date[lang]}`
  const logs = [t.log1, t.log2, t.log3, t.log4]

  return (
    <div className="design wide t-dev">
      <div className="dev-stage" ref={stage}>
        <h1 className="dev-title">{t.intro[lang]}</h1>
        <div className="window">
          <div className="tabbar">
            <span>shaadi.ts</span>
            <b className="run">{t.run[lang]}</b>
          </div>
          <pre aria-label={t.intro[lang]}>
            {codeLines(lang).map((bits, i) => (
              <div key={i} className="code-line">
                {bits.map(([text, kind], b) => (
                  <span key={b} className={kind}>
                    {letters(text).map((ch, c) => (
                      <span key={c} className="ch">
                        {ch}
                      </span>
                    ))}
                  </span>
                ))}
              </div>
            ))}
          </pre>
          <div className="terminal">
            <p className="log">$ npm run shaadi</p>
            {logs.map((l, i) => (
              <p key={i} className={`log ${i === 2 ? 'warn' : ''}`}>
                <b>{i === 2 ? '!' : '✓'}</b> {l[lang]}
              </p>
            ))}
            <div className="bar">
              <i />
            </div>
          </div>
        </div>

        <div className="flood">
          <div className="merge">
            <p className="mark">{'<<<<<<< groom'}</p>
            <p className="side side-groom" aria-label={couple.groom[lang]}>
              {letters(couple.groom[lang]).map((l, i) => (
                <span key={i} className="letter" aria-hidden="true">
                  {l}
                </span>
              ))}
            </p>
            <div className="middle">
              <p className="mark">{'======='}</p>
              <b className="weds-mark">{words.and[lang]}</b>
            </div>
            <p className="side side-bride" aria-label={couple.bride[lang]}>
              {letters(couple.bride[lang]).map((l, i) => (
                <span key={i} className="letter" aria-hidden="true">
                  {l}
                </span>
              ))}
            </p>
            <p className="mark">{'>>>>>>> bride'}</p>
          </div>
          <p className="flood-date">{dates}</p>
          {done && (
            <button
              className="btn again"
              onClick={() => {
                setDone(false)
                setPlaying(false)
                film.current?.play(0)
              }}
            >
              {t.again[lang]}
            </button>
          )}
          <div className="pair">
            <Couple />
          </div>
        </div>
      </div>

      <section className="branches">
        <h2>{t.branches[lang]}</h2>
        <p>{words.inviteLine[lang]}</p>
        <div className="graph" ref={graph}>
          <div className="heads">
            <div>
              <Bust who="groom" />
              <span>{couple.groom[lang]}</span>
            </div>
            <div>
              <Bust who="bride" />
              <span>{couple.bride[lang]}</span>
            </div>
          </div>
          <svg className="lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M9 0V73C9 84 50 80 50 90V100" stroke="#FFC61A" />
            <path d="M91 0V73C91 84 50 80 50 90V100" stroke="#FF7EB6" />
          </svg>
          <ol>
            {events.map((e, i) => (
              <li key={e.id} className={`commit ${i === events.length - 1 ? 'commit-last' : ''}`} style={{ '--side': i % 2 ? 1 : -1 } as CSSProperties}>
                <i className="dot-a" />
                <i className="dot-b" />
                <div className="commit-card">
                  <code>git commit -m "{e.id}"</code>
                  <EventDoodle id={e.id} />
                  <h3>{e.name[lang]}</h3>
                  <p>
                    <b>{e.date[lang]}</b>
                  </p>
                  <p>{e.time[lang]}</p>
                  <p>{e.about[lang]}</p>
                  <p>{e.venue[lang]}</p>
                  <Directions event={e} lang={lang} />
                </div>
              </li>
            ))}
            <li className="commit merged">
              <div className="commit-card">
                <code>git merge --forever</code>
                <h3>{t.merged[lang]}</h3>
                <p>{couple.groomParents[lang]}</p>
                <p>{couple.brideParents[lang]}</p>
              </div>
            </li>
          </ol>
        </div>
      </section>
      <section className="dev-count">
        <Countdown lang={lang} title={t.countdown} />
      </section>
      <Wishes lang={lang} title={t.wishes} />
      <Rsvp lang={lang} title={t.reply} />
    </div>
  )
}
