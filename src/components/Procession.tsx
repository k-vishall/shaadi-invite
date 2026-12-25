/* The groom on his horse and the dancing baraat. Legs move with the CSS variable --walk (-1 to 1). */
import { Groom } from './Doodles'

const line = { stroke: '#3A0710', strokeWidth: 2.6, strokeLinecap: 'round', strokeLinejoin: 'round' } as const

function Leg({ x, y, back = false, flip = false }: { x: number; y: number; back?: boolean; flip?: boolean }) {
  return (
    <g className={flip ? 'leg leg-b' : 'leg'} style={{ transformOrigin: `${x}px ${y}px` }}>
      <path d={`M${x - 8} ${y}l2 34-2 24h15l1-24 2-34z`} fill={back ? '#D9CDB8' : '#FFF9EC'} {...line} />
      <path d={`M${x - 8} ${y + 56}h16l2 9h-19z`} fill="#3A0710" />
      <path d={`M${x - 7} ${y + 42}h15`} stroke="#E9B949" strokeWidth="5" />
    </g>
  )
}

export function GroomOnHorse() {
  return (
    <svg className="horse" viewBox="0 0 262 242" aria-hidden="true">
      {/* royal umbrella */}
      <path d="M92 150V22" stroke="#A8761B" strokeWidth="5" />
      <path d="M34 34Q92-24 150 34z" fill="#EC2A7B" {...line} />
      <path d="M72 34Q80 2 92 5q14-2 22 29z" fill="#FFC21A" {...line} />
      <path d="M34 34q10 14 19 0 10 14 19 0 10 14 20 0 10 14 19 0 10 14 20 0 9 14 19 0z" fill="#0E7C6B" {...line} />
      <Leg x={82} y={164} back flip />
      <Leg x={186} y={164} back />
      <g className="rider">
        <g transform="translate(70 12) scale(.62)">
          <Groom />
        </g>
      </g>
      {/* tail, body, head */}
      <path className="tail" d="M54 128q-30 0-30 34 0 22-12 32 26 0 34-24 4-14 12-20z" fill="#7A0C1E" {...line} />
      <path d="M52 130q8-20 44-18h62q20-2 30-28 8-24 26-30l5-13 8 13q12 8 20 30 3 13-7 15-10 1-18-7-8 6-12 20-4 38-20 54-14 12-40 6H96q-34 6-44-14z" fill="#FFF9EC" {...line} />
      <path d="M214 54q-18 6-26 30-6 18-18 26-2-20 8-38 10-20 28-24z" fill="#7A0C1E" {...line} />
      <circle cx="224" cy="68" r="3" fill="#3A0710" />
      <path d="M216 58q-4 18 6 34M219 80l22-6M222 92q-30 8-58 18" fill="none" stroke="#C8102E" strokeWidth="4" strokeLinecap="round" />
      <path d="M190 100q12 16 22 10" fill="none" stroke="#FFC21A" strokeWidth="7" strokeDasharray=".1 8" strokeLinecap="round" />
      <path d="M220 42q-2-22 12-24 0 16-12 24z" fill="#0E7C6B" {...line} />
      {/* cloth */}
      <path d="M84 122q38 12 78 0l6 40q-44 16-90 0z" fill="#C8102E" {...line} />
      <path d="M80 152q42 14 86 0" fill="none" stroke="#FFC21A" strokeWidth="5" />
      <path d="M124 132l7 8-7 8-7-8z" fill="#FFC21A" />
      <Leg x={70} y={166} />
      <Leg x={174} y={166} flip />
    </svg>
  )
}

export function Dancer({ kurta, safa, dhol = false, late = false }: { kurta: string; safa: string; dhol?: boolean; late?: boolean }) {
  const skin = '#E3A67C'
  return (
    <svg className={`dancer ${late ? 'late' : ''}`} viewBox="0 0 90 170" aria-hidden="true">
      <path className="leg" style={{ transformOrigin: '38px 120px' }} d="M32 116l-2 44h12l4-44z" fill="#FFF9EC" {...line} />
      <path className="leg leg-b" style={{ transformOrigin: '52px 120px' }} d="M46 116l2 44h12l0-44z" fill="#FFF9EC" {...line} />
      <path d="M32 72q14-7 27 0l7 54q-20 8-41 0z" fill={kurta} {...line} />
      {dhol ? (
        <>
          <path d="M22 96h50q9 15 0 30H22z" fill="#C8102E" {...line} />
          <ellipse cx="22" cy="111" rx="7" ry="15" fill="#FFF9EC" {...line} />
          <path d="M30 97l8 28 9-28 9 28 9-28" fill="none" stroke="#FFC21A" strokeWidth="2.6" />
          <path d="M32 74q18 10 32 24" fill="none" stroke="#3A0710" strokeWidth="4" />
          <path className="arm" style={{ transformOrigin: '32px 78px' }} d="M32 78q-16 6-18 18l-8 8" fill="none" stroke={skin} strokeWidth="8" strokeLinecap="round" />
          <path className="arm arm-b" style={{ transformOrigin: '60px 78px' }} d="M60 78q16 4 18 18l2 10" fill="none" stroke={skin} strokeWidth="8" strokeLinecap="round" />
        </>
      ) : (
        <>
          <path className="arm" style={{ transformOrigin: '32px 78px' }} d="M32 78Q14 70 14 50V36" fill="none" stroke={skin} strokeWidth="8" strokeLinecap="round" />
          <path className="arm arm-b" style={{ transformOrigin: '60px 78px' }} d="M60 78q18-8 18-28V34" fill="none" stroke={skin} strokeWidth="8" strokeLinecap="round" />
        </>
      )}
      <circle cx="46" cy="50" r="19" fill={skin} {...line} />
      <path d="M41 49q3-4 6 0M53 49q3-4 6 0M43 58q7 7 13 0z" fill="#fff" {...line} />
      <path d="M26 46q-3-26 20-27 23 1 21 27-20-12-41 0z" fill={safa} {...line} />
      <path d="M27 42q-12 6-9 24 9-6 11-18z" fill={safa} {...line} />
    </svg>
  )
}
