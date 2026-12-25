/* The main page: one cover for each design. Tap a cover to open that design. */
import type { CSSProperties, ReactNode } from 'react'
import './gallery.css'
import { couple, gallery, truckWords, words, type Lang } from './details'
import { designs, type Design } from './designs'
import { Bust, Couple, EventDoodle } from './components/Doodles'
import { CUSP, Fish, Kite } from './components/Motifs'
import { GroomOnHorse } from './components/Procession'

/** Petals placed along a heart for the cover of design 12 */
const heart = Array.from({ length: 64 }, (_, i) => {
  const a = (i / 64) * Math.PI * 2 * 3
  const size = 1 - Math.floor(i / 22) * 0.3
  const x = 16 * Math.sin(a) ** 3
  const y = 13 * Math.cos(a) - 5 * Math.cos(2 * a) - 2 * Math.cos(3 * a) - Math.cos(4 * a)
  return { left: 50 + x * 2.3 * size, top: 47 - y * 1.75 * size, turn: i * 61, colour: ['#FFC21A', '#FF6B1A', '#FF5A8A', '#FFF0C9'][i % 4] }
})

function Cover({ id, lang }: { id: number; lang: Lang }) {
  const covers: Record<number, ReactNode> = {
    1: (
      <span className="cv cv-palace">
        <span className="cv-arch">
          <Couple />
        </span>
      </span>
    ),
    2: (
      <span className="cv cv-letter">
        <span className="cv-envelope">
          <b>♥</b>
        </span>
      </span>
    ),
    3: (
      <span className="cv cv-truck">
        <span className="cv-truck-art">
          <Bust who="groom" />
          <Bust who="bride" />
        </span>
        <b>{truckWords.horn[lang]}</b>
      </span>
    ),
    4: (
      <span className="cv cv-film">
        <Bust who="groom" />
        <Bust who="bride" />
      </span>
    ),
    5: (
      <span className="cv cv-kites">
        <Kite a="#E8336D" b="#FFD23F" />
        <Kite a="#FFD23F" b="#F07C1D" />
      </span>
    ),
    6: (
      <span className="cv cv-madhubani">
        <Fish />
        <Fish />
        <Fish />
      </span>
    ),
    7: (
      <span className="cv cv-cards">
        <span>
          <i>K♥</i>
          <Bust who="groom" />
        </span>
        <span>
          <i>Q♥</i>
          <Bust who="bride" />
        </span>
      </span>
    ),
    8: (
      <span className="cv cv-chat">
        <i>🎉</i>
        <i>😅</i>
        <i>🕺 🥁</i>
        <i>🙏 ❤️</i>
      </span>
    ),
    9: (
      <span className="cv cv-haveli">
        {['#FFCF5A', '#0E6F70', '#0E6F70', '#FFCF5A'].map((fill, i) => (
          <svg key={i} viewBox="0 0 200 276">
            <path d={CUSP} fill={fill} stroke="#fff" strokeWidth="12" />
          </svg>
        ))}
      </span>
    ),
    10: (
      <span className="cv cv-train">
        <span className="cv-sign">
          {couple.groom.hi} {words.and.hi} {couple.bride.hi}
          <br />
          {couple.groom.en} {words.and.en} {couple.bride.en}
        </span>
        <span className="cv-rail">
          <EventDoodle id="barat" />
        </span>
      </span>
    ),
    11: (
      <span className="cv cv-reel">
        <i />
        <i />
        <i />
        <b>{couple.groom[lang]}</b>
        <em>{words.and[lang]}</em>
        <b>{couple.bride[lang]}</b>
        <svg viewBox="0 0 24 24">
          <path d="M7 3.5v17l14-8.5z" />
        </svg>
      </span>
    ),
    12: (
      <span className="cv cv-swarm">
        {heart.map((p, i) => (
          <i key={i} style={{ left: `${p.left}%`, top: `${p.top}%`, background: p.colour, rotate: `${p.turn}deg`, '--dx': `${Math.cos(i * 2.4) * 60}px`, '--dy': `${Math.sin(i * 2.4) * 90}px` } as CSSProperties} />
        ))}
      </span>
    ),
    13: (
      <span className="cv cv-journey">
        <GroomOnHorse />
      </span>
    ),
    14: (
      <span className="cv cv-dev">
        <code>
          <i>merge(</i>
          <i>  '{couple.groom[lang]}',</i>
          <i>  '{couple.bride[lang]}'</i>
          <i>)</i>
        </code>
        <b>{words.and[lang]} ♥</b>
      </span>
    ),
  }
  return covers[id]
}

function Covers({ list, lang }: { list: Design[]; lang: Lang }) {
  return (
    <ol>
      {list.map((d) => (
        <li key={d.id}>
          <a href={`#/${d.id}`}>
            <span aria-hidden="true">
              <Cover id={d.id} lang={lang} />
            </span>
            <span className="gallery-label">
              <b>{d.id}</b>
              <span>
                <strong>{d.name[lang]}</strong>
                <span>{d.about[lang]}</span>
              </span>
            </span>
          </a>
        </li>
      ))}
    </ol>
  )
}

export function Gallery({ lang }: { lang: Lang }) {
  return (
    <main className="gallery">
      <header>
        <p className="gallery-names">
          {couple.groom[lang]} {words.and[lang]} {couple.bride[lang]}
        </p>
        <h1>{gallery.title[lang]}</h1>
        <p>{gallery.intro[lang]}</p>
        <p className="gallery-sample">{gallery.sample[lang]}</p>
      </header>
      <h2>{gallery.moving[lang]}</h2>
      <Covers list={designs.filter((d) => d.moving)} lang={lang} />
      <h2>{gallery.still[lang]}</h2>
      <Covers list={designs.filter((d) => !d.moving)} lang={lang} />
    </main>
  )
}
