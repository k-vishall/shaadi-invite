/* Design 3: the painted back of an Indian truck */
import { useState } from 'react'
import '@fontsource/modak'
import '@fontsource/baloo-2/500.css'
import '@fontsource/baloo-2/700.css'
import '@fontsource/baloo-2/800.css'
import './truck.css'
import { couple, events, truckWords as t, weddingMoment, words, type Lang } from '../details'
import { Bust, EventDoodle } from '../components/Doodles'
import { LemonChilli } from '../components/Motifs'
import { Countdown, Directions, Rsvp, Wishes } from '../components/Sections'

/** Two-tone truck horn, made in the browser so there is no sound file to load */
function honk() {
  try {
    const audio = new AudioContext()
    const volume = audio.createGain()
    volume.connect(audio.destination)
    ;[0, 0.32].forEach((start, i) => {
      const at = audio.currentTime + start
      const length = i ? 0.55 : 0.22
      volume.gain.setValueAtTime(0.0001, at)
      volume.gain.exponentialRampToValueAtTime(0.16, at + 0.03)
      volume.gain.setValueAtTime(0.16, at + length - 0.05)
      volume.gain.exponentialRampToValueAtTime(0.0001, at + length)
      for (const pitch of [311, 392, 466]) {
        const tone = audio.createOscillator()
        tone.type = 'sawtooth'
        tone.frequency.value = pitch
        tone.connect(volume)
        tone.start(at)
        tone.stop(at + length)
      }
    })
    setTimeout(() => void audio.close(), 1200)
  } catch {
    // No sound on this phone; the truck still shakes
  }
}

const [year, month, day] = weddingMoment.slice(0, 10).split('-')

export default function Truck({ lang }: { lang: Lang }) {
  const [honks, setHonks] = useState(0)
  const plate = `${couple.groom.en[0]}${couple.bride.en[0]} ${day} ${month} ${year}`

  return (
    <div className="design t-truck">
      <header className="truck">
        <div key={honks} className={honks ? 'body shaking' : 'body'}>
          <div className="crown">
            <p>{t.top[lang]}</p>
          </div>
          <h1>
            <span>{couple.groom[lang]}</span>
            <small>{words.and[lang]}</small>
            <span>{couple.bride[lang]}</span>
          </h1>
          <div className="doors">
            <div className="panel panel-groom">
              <Bust who="groom" />
            </div>
            <div className="panel panel-bride">
              <Bust who="bride" />
            </div>
          </div>
          <button
            className="horn"
            onClick={() => {
              honk()
              setHonks((n) => n + 1)
            }}
          >
            {t.horn[lang]}
          </button>
          <div className="bumper">
            <i className="lamp" />
            <span className="plate">{plate}</span>
            <i className="lamp" />
          </div>
          <div className="charm">
            <LemonChilli />
          </div>
        </div>
        <div className="wheels" aria-hidden="true">
          <i />
          <i />
        </div>
        <p className="horn-hint">{t.hornHint[lang]}</p>
      </header>

      <section className="intro">
        <p className="slogan">{t.slogan[lang]}</p>
        <p>{words.inviteLine[lang]}</p>
        <p className="parents">{couple.groomParents[lang]}</p>
        <p className="parents">{couple.brideParents[lang]}</p>
      </section>

      <section className="stops">
        <h2>{t.events[lang]}</h2>
        <ol>
          {events.map((e) => (
            <li key={e.id} className="board-panel">
              <div className="stop-art">
                <EventDoodle id={e.id} />
              </div>
              <div>
                <h3>{e.name[lang]}</h3>
                <p>{e.about[lang]}</p>
              </div>
              <p className="plate">
                {e.date[lang]}, {e.time[lang]}
              </p>
              <p className="stop-place">{e.venue[lang]}</p>
              <Directions event={e} lang={lang} />
            </li>
          ))}
        </ol>
      </section>

      <section className="distance">
        <Countdown lang={lang} title={t.countdown} />
      </section>
      <Wishes lang={lang} title={t.wishes} />
      <Rsvp lang={lang} title={t.reply} />
    </div>
  )
}
