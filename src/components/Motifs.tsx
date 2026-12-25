/* Small shapes used by more than one design */

/** Mughal cusped arch, drawn in a 200 x 270 box */
export const CUSP = 'M10 270V120q0-22 16-26-2-26 22-32 4-24 28-26 6-20 24-30 18 10 24 30 24 2 28 26 24 6 22 32 16 4 16 26v150z'

/** Put once on a page, then use clip-path: url(#cusp) to cut anything into the arch */
export function CuspClip() {
  return (
    <svg width="0" height="0" style={{ position: 'absolute', width: 0, height: 0 }} aria-hidden="true">
      <clipPath id="cusp" clipPathUnits="objectBoundingBox">
        <path d={CUSP} transform="scale(.005 .0037037)" />
      </clipPath>
    </svg>
  )
}

export function Kite({ a, b }: { a: string; b: string }) {
  return (
    <svg viewBox="0 0 120 170" aria-hidden="true">
      <path d="M60 124c-14 14 14 22 0 40" fill="none" stroke="#12355B" strokeWidth="2" />
      <path d="M60 122l-15 20h30z" fill={b} stroke="#12355B" strokeWidth="2" strokeLinejoin="round" />
      <path d="M60 4l56 60-56 60L4 64z" fill={a} stroke="#12355B" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M60 4l56 60H4z" fill={b} opacity=".95" />
      <path d="M60 4l56 60-56 60L4 64zM60 4v120M4 64Q60 10 116 64" fill="none" stroke="#12355B" strokeWidth="2.5" strokeLinejoin="round" />
    </svg>
  )
}

export function Fish() {
  return (
    <svg viewBox="0 0 90 44" aria-hidden="true">
      <g stroke="var(--line, #16243D)" strokeWidth="2.2" strokeLinejoin="round">
        <path d="M62 22l24-16q-6 16 0 32z" fill="var(--fish-b, #F0B429)" />
        <path d="M4 22Q30-6 66 22 30 50 4 22z" fill="var(--fish-a, #C7331F)" />
        <path d="M24 10q8 12 0 24M34 8q8 14 0 28M44 10q7 12 0 24M53 14q5 8 0 16" fill="none" />
        <circle cx="15" cy="20" r="4.5" fill="#fff" />
        <circle cx="14.5" cy="20" r="1.4" fill="var(--line, #16243D)" />
      </g>
    </svg>
  )
}

/** Lemon and chillies that keep the evil eye away */
export function LemonChilli() {
  return (
    <svg viewBox="0 0 40 110" aria-hidden="true">
      <path d="M20 0v100" stroke="#222" strokeWidth="2" />
      {[14, 28, 42].map((y) => (
        <path key={y} d={`M20 ${y}q-16 2-18 16 14 0 18-10 4 10 18 10-2-14-18-16z`} fill="#1E9E4A" stroke="#0C3D1D" strokeWidth="1.6" />
      ))}
      <ellipse cx="20" cy="76" rx="14" ry="16" fill="#FFE14A" stroke="#6B5200" strokeWidth="2" />
      <path d="M12 98h16l-3 10H15z" fill="#222" />
    </svg>
  )
}
