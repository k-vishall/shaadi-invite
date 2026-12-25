/*
 * Hand-drawn style doodles, made with SVG so they stay sharp on every phone.
 * Each design can recolour them with CSS variables such as --d-red.
 */
import type { EventId } from '../details'

const INK = 'var(--d-ink, #3A0710)'
const SKIN = 'var(--d-skin, #F2C29A)'
const RED = 'var(--d-red, #C8102E)'
const MAROON = 'var(--d-maroon, #7A0C1E)'
const GOLD = 'var(--d-gold, #E9B949)'
const MARIGOLD = 'var(--d-marigold, #F59E0B)'
const CREAM = 'var(--d-cream, #FFF4DC)'
const GREEN = 'var(--d-green, #0F6B5C)'

const line = { stroke: INK, strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

function Face({ cx, cy, look }: { cx: number; cy: number; look: 1 | -1 }) {
  return (
    <g>
      <circle cx={cx} cy={cy} r="27" fill={SKIN} {...line} />
      <path d={`M${cx - 13 + look * 2} ${cy - 2}q4 -5 8 0M${cx + 5 + look * 2} ${cy - 2}q4 -5 8 0`} fill="none" {...line} />
      <path d={`M${cx - 7 + look * 2} ${cy + 11}q7 7 14 0`} fill="none" {...line} />
      <circle cx={cx - 15} cy={cy + 9} r="5" fill="#E8677A" opacity=".55" />
      <circle cx={cx + 16} cy={cy + 9} r="5" fill="#E8677A" opacity=".55" />
    </g>
  )
}

/** Groom in sherwani and safa */
export function Groom({ x = 0 }: { x?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {/* churidar and mojari */}
      <path d="M54 214l-3 36h16l5-34M88 216l5 34h16l-3-36" fill={CREAM} {...line} />
      <path d="M51 248q-14 1-15 9h31v-9M109 248q14 1 15 9H93v-9" fill={GOLD} {...line} />
      {/* sherwani */}
      <path d="M58 106q22-10 44 0l14 16 6 58-15 4-4-36 9 74q-32 12-64 0l9-74-4 36-15-4 6-58z" fill={CREAM} {...line} />
      <path d="M80 108v116" fill="none" stroke={GOLD} strokeWidth="6" />
      {[124, 142, 160, 178].map((y) => (
        <circle key={y} cx="80" cy={y} r="2.6" fill={MAROON} />
      ))}
      <path d="M49 211q31 11 62 0" fill="none" stroke={GOLD} strokeWidth="5" />
      {/* red stole */}
      <path d="M61 108q-6 40 40 108l12-4q-38-55-35-106z" fill={RED} {...line} />
      {/* pearl mala */}
      <path d="M64 108q16 34 32 0" fill="none" stroke="#FFFDF5" strokeWidth="5" strokeDasharray="0.1 7" strokeLinecap="round" />
      <circle cx="46" cy="186" r="7" fill={SKIN} {...line} />
      <circle cx="114" cy="186" r="7" fill={SKIN} {...line} />
      <Face cx={80} cy={76} look={1} />
      <path d="M71 83q9-6 18 0" fill="none" {...line} />
      {/* safa with kalgi */}
      <path d="M51 66q-4-38 30-40 34 0 30 40-30-17-60 0z" fill={RED} {...line} />
      <path d="M55 52q24-18 50-4M63 39q18-9 34 2" fill="none" stroke={GOLD} strokeWidth="3" />
      <path d="M108 50q22 10 12 44-12-14-13-30" fill={RED} {...line} />
      <path d="M80 36q-10-22 6-32 4 18-6 32z" fill={GREEN} {...line} />
      <circle cx="80" cy="42" r="6" fill={GOLD} {...line} />
    </g>
  )
}

/** Head and shoulders only, for frames, cards and round pictures */
export function Bust({ who }: { who: 'groom' | 'bride' }) {
  return (
    <svg viewBox="22 0 116 128" aria-hidden="true">
      {who === 'groom' ? <Groom /> : <Bride />}
    </svg>
  )
}

/** Bride in lehnga and dupatta */
export function Bride({ x = 0 }: { x?: number }) {
  return (
    <g transform={`translate(${x} 0)`}>
      {/* dupatta behind */}
      <path d="M46 78q-4-52 34-52t34 52l18 122q-18 8-30-2L58 198q-12 10-30 2z" fill={MAROON} {...line} />
      {/* lehnga */}
      <path d="M62 150h36l40 102q-58 16-116 0z" fill={RED} {...line} />
      <path d="M31 229q49 14 98 0M27 240q53 15 106 0" fill="none" stroke={GOLD} strokeWidth="4" />
      <path d="M70 156l-20 72M80 158v74M90 156l20 72" fill="none" stroke={GOLD} strokeWidth="1.6" strokeDasharray="1 8" strokeLinecap="round" />
      {[40, 60, 80, 100, 120].map((cx) => (
        <path key={cx} d={`M${cx} 213l5 6-5 6-5-6z`} fill={GOLD} />
      ))}
      {/* choli and arms */}
      <path d="M62 108q18-8 36 0l2 30H60z" fill={RED} {...line} />
      <path d="M60 138h40v12H60z" fill={SKIN} {...line} />
      <path d="M62 110l-18 32 30 8M98 110l18 32-30 8" fill="none" stroke={SKIN} strokeWidth="9" strokeLinecap="round" />
      <path d="M56 141l8 9M104 141l-8 9" stroke={GOLD} strokeWidth="11" />
      <path d="M72 150q8-10 16 0-8 8-16 0z" fill={SKIN} {...line} />
      {/* necklace */}
      <path d="M67 108q13 24 26 0" fill="none" stroke={GOLD} strokeWidth="5" />
      <circle cx="80" cy="122" r="4" fill={GREEN} {...line} />
      <Face cx={80} cy={76} look={-1} />
      {/* hair, maang tikka, earrings, nath */}
      <path d="M53 74q-1-28 27-28t27 28q-18-4-27-20-9 16-27 20z" fill={INK} />
      <path d="M80 47v17" stroke={GOLD} strokeWidth="2.4" />
      <circle cx="80" cy="66" r="4.5" fill={GOLD} {...line} />
      <circle cx="80" cy="75" r="2" fill={RED} />
      <path d="M52 84l-4 10h9zM108 84l-5 10h9z" fill={GOLD} {...line} />
      <circle cx="73" cy="85" r="5" fill="none" stroke={GOLD} strokeWidth="1.8" />
      <path d="M50 62q30-44 60 0" fill="none" stroke={GOLD} strokeWidth="4" />
    </g>
  )
}

export function Couple() {
  return (
    <svg viewBox="0 0 310 264" role="img" aria-label="Doodle of the groom in a sherwani and the bride in a lehnga">
      <Groom x={-4} />
      <Bride x={152} />
      <path className="heart" d="M155 70c-22-13-18-34-6-32 4 1 6 5 6 8 0-3 2-7 6-8 12-2 16 19-6 32z" fill={RED} {...line} />
    </svg>
  )
}

export function Diya() {
  return (
    <svg viewBox="0 0 60 60" aria-hidden="true">
      <path className="flame" d="M30 6q14 17 0 27-14-10 0-27z" fill={MARIGOLD} {...line} />
      <path d="M6 34h48q-4 20-24 20T6 34z" fill={RED} {...line} />
      <path d="M13 43q17 8 34 0" fill="none" stroke={GOLD} strokeWidth="3" />
    </svg>
  )
}

export function Elephant({ flip = false }: { flip?: boolean }) {
  return (
    <svg viewBox="0 0 140 110" aria-hidden="true" style={flip ? { transform: 'scaleX(-1)' } : undefined}>
      <path d="M30 40q8-24 44-22 36 2 38 34l2 46H96l-2-20H66l-2 20H46V70q-10-2-14-12-8 4-8 20 0 14-12 12l2-8q5 3 5-8-2-26 11-34z" fill="#B9AFC0" {...line} />
      <path d="M58 30q20 4 18 24-4 16-18 8z" fill="#D9CFDD" {...line} />
      <path d="M78 24q22-2 30 14l-4 30q-16 8-30 0z" fill={RED} {...line} />
      <path d="M80 62q14 7 24 0" fill="none" stroke={GOLD} strokeWidth="4" />
      <circle cx="41" cy="40" r="2.8" fill={INK} />
      <path d="M32 58q4 10 14 8" fill="none" stroke={CREAM} strokeWidth="5" strokeLinecap="round" />
      <path d="M114 56q14 10 8 26" fill="none" {...line} />
    </svg>
  )
}

function Tikka() {
  return (
    <>
      <ellipse cx="60" cy="72" rx="52" ry="24" fill={GOLD} {...line} />
      <ellipse cx="60" cy="68" rx="40" ry="15" fill={CREAM} {...line} />
      <circle cx="40" cy="68" r="10" fill={RED} {...line} />
      <path d="M62 62l5 3M72 70l5-2M66 74l5 2M80 64l4 3" {...line} />
      <path d="M86 56q10 13 0 18-10-5 0-18z" fill={MARIGOLD} {...line} />
      <path d="M56 46q-8-20 4-34 12 14 4 34z" fill={RED} {...line} />
    </>
  )
}

function Haldi() {
  return (
    <>
      <path d="M18 50h84q-6 44-42 44T18 50z" fill={MAROON} {...line} />
      <path d="M22 52q10-22 24-10 12-20 28-2 16-8 24 12z" fill={MARIGOLD} {...line} />
      <path d="M28 66q32 12 64 0" fill="none" stroke={GOLD} strokeWidth="4" />
      <path d="M94 16q10 12 0 18-10-6 0-18zM24 20q8 10 0 15-8-5 0-15zM62 6q8 10 0 15-8-5 0-15z" fill={GOLD} {...line} />
    </>
  )
}

function Mehndi() {
  return (
    <>
      <path d="M36 98V66L18 48q-4-12 9-8l13 14V20q5-10 11 0v30l3-38q6-9 11 1l-1 37 7-33q7-8 11 2l-6 36 10-22q8-6 10 3L82 68v30z" fill={SKIN} {...line} />
      <circle cx="60" cy="70" r="12" fill="none" stroke="#8A2B0E" strokeWidth="3" strokeDasharray="4 3" />
      <circle cx="60" cy="70" r="4" fill="#8A2B0E" />
      <path d="M45 24v.1M59 16v.1M74 22v.1M88 36v.1" stroke="#8A2B0E" strokeWidth="6" strokeLinecap="round" />
      <path d="M40 90h38" stroke={RED} strokeWidth="7" />
    </>
  )
}

function Mandha() {
  return (
    <>
      <path d="M22 96V38M98 96V38" stroke={MAROON} strokeWidth="7" strokeLinecap="round" />
      <path d="M10 40Q60-16 110 40z" fill={RED} {...line} />
      <path d="M10 40q8 14 17 0 8 14 17 0 8 14 16 0 9 14 17 0 9 14 16 0 9 14 17 0z" fill={GOLD} {...line} />
      <path d="M60 4v10" {...line} />
      <path d="M42 96h36l-6-14H48z" fill={GOLD} {...line} />
      <path d="M60 58q14 16 0 24-14-8 0-24z" fill={MARIGOLD} {...line} />
      <path d="M8 98h104" {...line} />
    </>
  )
}

function Barat() {
  return (
    <>
      {/* dhol */}
      <g transform="rotate(-10 60 62)">
        <path d="M24 36h66q14 24 0 50H24z" fill={RED} {...line} />
        <ellipse cx="24" cy="61" rx="11" ry="25" fill={CREAM} {...line} />
        <path d="M34 37l14 48 14-48 14 48 14-48" fill="none" stroke={GOLD} strokeWidth="3" />
      </g>
      <path d="M70 26l26-20M42 26L22 8" stroke={MAROON} strokeWidth="5" strokeLinecap="round" />
      <path d="M104 40q8-2 8-12v-8l8 3M8 46q6-2 6-10v-8" fill="none" {...line} />
    </>
  )
}

const eventArt: Record<EventId, () => React.JSX.Element> = {
  tikka: Tikka,
  haldi: Haldi,
  mehndi: Mehndi,
  mandha: Mandha,
  barat: Barat,
}

export function EventDoodle({ id }: { id: EventId }) {
  const Art = eventArt[id]
  return (
    <svg viewBox="0 0 120 104" aria-hidden="true">
      <Art />
    </svg>
  )
}

/** Marigold garlands hanging from the top of the screen */
export function Toran() {
  return (
    <div className="toran" aria-hidden="true">
      {[4, 2, 3, 2, 4, 2, 3, 2, 4].map((beads, i) => (
        <span key={i} style={{ animationDelay: `${i * -0.35}s` }}>
          {Array.from({ length: beads }, (_, b) => (
            <i key={b} />
          ))}
          <b />
        </span>
      ))}
    </div>
  )
}
