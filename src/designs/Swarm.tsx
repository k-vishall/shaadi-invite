/* Design 12: nine thousand petals fly together and draw every picture and name. */
import { useEffect, useRef, useState } from 'react'
import '@fontsource/modak'
import '@fontsource/baloo-2/500.css'
import '@fontsource/baloo-2/700.css'
import '@fontsource/baloo-2/800.css'
import './swarm.css'
import { couple, events, swarmWords as t, words, type Lang } from '../details'
import { Bride, Couple, EventDoodle, Groom } from '../components/Doodles'
import { Countdown, Directions, Rsvp, Wishes } from '../components/Sections'
import { calmMotion, Player, scrollThrough, useAutoPlay, useDhol } from '../motion/helpers'

const COUNT = 9000
const SECONDS = 48
const FLOWERS = ['#FFC21A', '#FF9A1F', '#FF6B1A', '#FFF0C9', '#FF5A8A']

/** Where each petal goes, in picture pixels measured from the centre, and its colour */
type Shape = { xy: Float32Array; rgb: Float32Array; width: number; height: number } | 'scatter'

const VERTEX = `
attribute vec2 a_from, a_to;
attribute vec3 a_from_colour, a_to_colour;
attribute vec4 a_seed;
uniform vec2 u_screen, u_touch;
uniform float u_mix, u_time, u_size, u_ratio, u_power;
varying vec3 v_colour;
varying float v_turn;
void main() {
  // Petals leave one after another, not all together
  float m = clamp((u_mix - a_seed.x * .42) / .58, 0., 1.);
  m = m * m * (3. - 2. * m);
  float fly = sin(m * 3.14159);
  vec2 p = mix(a_from, a_to, m);
  float turn = a_seed.y * 6.2832 + m * 5.;
  p += fly * vec2(cos(turn), sin(turn)) * (40. + 150. * a_seed.z);
  p += vec2(sin(u_time * 1.3 + a_seed.y * 40.), cos(u_time + a_seed.z * 40.)) * 1.2;
  vec2 away = p - u_touch;
  float near = exp(-dot(away, away) / 6500.);
  p += normalize(away + .001) * near * u_power * (50. + 90. * a_seed.w);
  gl_Position = vec4(p.x / u_screen.x * 2. - 1., 1. - p.y / u_screen.y * 2., 0., 1.);
  gl_PointSize = (u_size * (.75 + .6 * a_seed.z) + fly * 6. + near * u_power * 5.) * u_ratio;
  v_colour = mix(a_from_colour, a_to_colour, m) * (.84 + .28 * a_seed.w);
  v_turn = a_seed.y * 6.2832 + fly * 5. + sin(u_time * .8 + a_seed.x * 30.) * .35;
}`

const FRAGMENT = `
precision mediump float;
varying vec3 v_colour;
varying float v_turn;
void main() {
  vec2 p = gl_PointCoord - .5;
  p = mat2(cos(v_turn), -sin(v_turn), sin(v_turn), cos(v_turn)) * p;
  float d = length(vec2(p.x * (1.75 + p.y * 1.3), p.y));
  float a = 1. - smoothstep(.4, .5, d);
  if (a < .02) discard;
  gl_FragColor = vec4(v_colour * (.88 + p.y * .5) * a, a);
}`

const hex = (c: string) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16) / 255)

/** The colour used for eyes and smiles */
const FACE_LINE = [90, 16, 48]

/** Picks random coloured points from a drawn picture */
function pick(canvas: HTMLCanvasElement): Shape {
  const { width, height } = canvas
  const { data } = canvas.getContext('2d')!.getImageData(0, 0, width, height)
  const solid: number[] = []
  const face: number[] = []
  for (let i = 0; i < width * height; i++) {
    if (data[i * 4 + 3] <= 140) continue
    const isFace = Math.abs(data[i * 4] - FACE_LINE[0]) + Math.abs(data[i * 4 + 1] - FACE_LINE[1]) + Math.abs(data[i * 4 + 2] - FACE_LINE[2]) < 24
    ;(isFace ? face : solid).push(i)
  }
  // Eyes and smiles are thin, so they get extra petals, and those lie on top
  const faceCount = Math.min(Math.round(COUNT * 0.12), Math.round(((face.length * 2.2) / (solid.length + 1)) * COUNT))
  const xy = new Float32Array(COUNT * 2)
  const rgb = new Float32Array(COUNT * 3)
  for (let n = 0; n < COUNT && solid.length; n++) {
    const from = n >= COUNT - faceCount ? face : solid
    const i = from[Math.floor(Math.random() * from.length)]
    xy[n * 2] = (i % width) + Math.random() - width / 2
    xy[n * 2 + 1] = Math.floor(i / width) + Math.random() - height / 2
    for (let c = 0; c < 3; c++) rgb[n * 3 + c] = data[i * 4 + c] / 255
  }
  return { xy, rgb, width, height }
}

function newCanvas(width: number, height: number) {
  const canvas = document.createElement('canvas')
  canvas.width = Math.ceil(width)
  canvas.height = Math.ceil(height)
  return canvas
}

/** Turns one of our SVG doodles into petals. Dark lines become light ones, so they show on the dark page. */
async function fromDoodle(svg: SVGSVGElement, person = false): Promise<Shape> {
  const { width: w, height: h } = svg.viewBox.baseVal
  const scale = 460 / Math.max(w, h)
  const copy = svg.cloneNode(true) as SVGSVGElement
  copy.setAttribute('width', String(w * scale))
  copy.setAttribute('height', String(h * scale))
  const xml = new XMLSerializer()
    .serializeToString(copy)
    .replace(/fill="var\(--d-ink[^"]*"/g, 'fill="#8A3557"')
    .replace(/fill="none" stroke="var\(--d-ink[^"]*" stroke-width="2.4"/g, person ? `fill="none" stroke="rgb(${FACE_LINE})" stroke-width="2.7"` : '$&')
    .replace(/stroke="var\(--d-ink[^"]*"/g, 'stroke="#FFE9B8"')
    .replace(/var\(--d-maroon[^)]*\)/g, '#C2185B')
    .replace(/var\(--[\w-]+, (#\w+)\)/g, '$1')
  const image = new Image()
  image.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(xml)}`
  await image.decode()
  const canvas = newCanvas(w * scale, h * scale)
  canvas.getContext('2d')!.drawImage(image, 0, 0, canvas.width, canvas.height)
  return pick(canvas)
}

// Baloo has open letters, so the petals stay easy to read
const FONT = (size: number) => `800 ${size}px "Baloo 2", sans-serif`

/** Lines of text, each as wide as it can be */
async function fromText(lines: { text: string; colour: string; size: number }[]): Promise<Shape> {
  const all = lines.map((l) => l.text).join('')
  await document.fonts.load(FONT(100), all)
  const canvas = newCanvas(640, 900)
  const ctx = canvas.getContext('2d')!
  let y = 0
  for (const line of lines) {
    ctx.font = FONT(100)
    const size = Math.min(line.size, (100 * 620) / ctx.measureText(line.text).width)
    ctx.font = FONT(size)
    const box = ctx.measureText(line.text)
    y += box.actualBoundingBoxAscent
    ctx.fillStyle = line.colour
    ctx.fillText(line.text, 320 - box.width / 2, y)
    y += box.actualBoundingBoxDescent + 22
  }
  const cut = newCanvas(640, y - 22)
  cut.getContext('2d')!.drawImage(canvas, 0, 0)
  return pick(cut)
}

function makeProgram(gl: WebGLRenderingContext) {
  const program = gl.createProgram()!
  for (const [type, source] of [
    [gl.VERTEX_SHADER, VERTEX],
    [gl.FRAGMENT_SHADER, FRAGMENT],
  ] as const) {
    const shader = gl.createShader(type)!
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
  }
  gl.linkProgram(program)
  return gl.getProgramParameter(program, gl.LINK_STATUS) ? program : null
}

export default function Swarm({ lang }: { lang: Lang }) {
  const scene = useRef<HTMLDivElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const sources = useRef<HTMLDivElement>(null)
  const [now, setNow] = useState(0)
  const [plain, setPlain] = useState(false)
  const auto = useAutoPlay(scene, SECONDS)
  const dhol = useDhol(scene)

  const first = events[0].date[lang].split(' ')
  const last = events[events.length - 1].date[lang].split(' ')

  // One caption for each picture, in the same order as the shapes below
  const captions = [
    <>
      <h1 className="swarm-start">{t.start[lang]}</h1>
      <p>{t.touch[lang]}</p>
    </>,
    <>
      <h2>{couple.groom[lang]}</h2>
      <p>{couple.groomParents[lang]}</p>
    </>,
    <>
      <h2>{couple.bride[lang]}</h2>
      <p>{couple.brideParents[lang]}</p>
    </>,
    <>
      <h2>{t.together[lang]}</h2>
      <p className="spoken">
        {couple.groom[lang]} {words.and[lang]} {couple.bride[lang]}
      </p>
    </>,
    <>
      <p className="spoken">
        {first[0]} + {events[events.length - 1].date[lang]}
      </p>
      <p>{words.inviteLine[lang]}</p>
    </>,
    ...events.map((e) => (
      <>
        <h2>{e.name[lang]}</h2>
        <p>
          <b>
            {e.date[lang]}, {e.time[lang]}
          </b>
        </p>
        <p>{e.about[lang]}</p>
      </>
    )),
    <>
      <h2>{t.end[lang]}</h2>
      <p>
        <a className="btn" href="#rsvp" onClick={(e) => (e.preventDefault(), document.getElementById('rsvp')?.scrollIntoView())}>
          {words.rsvpTitle[lang]}
        </a>
      </p>
    </>,
  ]
  const steps = captions.length

  useEffect(() => {
    const canvas = canvasRef.current!
    const stage = canvas.parentElement!
    const gl = canvas.getContext('webgl', { antialias: false, premultipliedAlpha: true })
    const program = gl && makeProgram(gl)
    if (!gl || !program) {
      setPlain(true)
      return
    }
    gl.useProgram(program)
    gl.enable(gl.BLEND)
    gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA)

    const attribute = (name: string, size: number) => {
      const buffer = gl.createBuffer()
      const place = gl.getAttribLocation(program, name)
      return (data: Float32Array) => {
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
        gl.bufferData(gl.ARRAY_BUFFER, data, gl.DYNAMIC_DRAW)
        gl.enableVertexAttribArray(place)
        gl.vertexAttribPointer(place, size, gl.FLOAT, false, 0, 0)
      }
    }
    const setFrom = attribute('a_from', 2)
    const setTo = attribute('a_to', 2)
    const setFromColour = attribute('a_from_colour', 3)
    const setToColour = attribute('a_to_colour', 3)
    attribute('a_seed', 4)(Float32Array.from({ length: COUNT * 4 }, Math.random))
    const uniform = (name: string) => gl.getUniformLocation(program, name)
    const u = { screen: uniform('u_screen'), touch: uniform('u_touch'), mix: uniform('u_mix'), time: uniform('u_time'), size: uniform('u_size'), ratio: uniform('u_ratio'), power: uniform('u_power') }

    const flowerColours = new Float32Array(COUNT * 3)
    for (let n = 0; n < COUNT; n++) flowerColours.set(hex(FLOWERS[n % FLOWERS.length]), n * 3)
    const random = Float32Array.from({ length: COUNT * 2 }, Math.random)

    let shapes: Shape[] = []
    let placed: Float32Array[] = []
    let shown = -1
    let ratio = 1
    let size = 6

    /** Puts every picture in the space above the caption, for this screen size */
    function layout() {
      const w = stage.clientWidth
      const h = stage.clientHeight
      ratio = Math.min(2, devicePixelRatio || 1)
      canvas.width = w * ratio
      canvas.height = h * ratio
      gl!.viewport(0, 0, canvas.width, canvas.height)
      gl!.uniform2f(u.screen, w, h)
      size = Math.max(5.5, Math.min(w, h) / 112)
      placed = shapes.map((shape) => {
        if (shape === 'scatter') return random.map((v, i) => (i % 2 ? v * h * 0.66 : v * w))
        const scale = Math.min((Math.min(w, 900) * 0.88) / shape.width, (h * 0.52) / shape.height)
        return shape.xy.map((v, i) => v * scale + (i % 2 ? h * 0.385 : w / 2))
      })
      shown = -1
    }

    let alive = true
    const svgs = [...sources.current!.querySelectorAll('svg')]
    void Promise.all([
      'scatter' as const,
      fromDoodle(svgs[0], true),
      fromDoodle(svgs[1], true),
      fromText([
        { text: couple.groom[lang], colour: '#FFC21A', size: 230 },
        { text: words.and[lang], colour: '#FFF0C9', size: 130 },
        { text: couple.bride[lang], colour: '#FF5A8A', size: 230 },
      ]),
      fromText([
        { text: `${first[0]} + ${last[0]}`, colour: '#FFC21A', size: 300 },
        { text: last.slice(1).join(' '), colour: '#FF7A3D', size: 150 },
      ]),
      ...events.map((_, i) => fromDoodle(svgs[2 + i])),
      fromDoodle(svgs[2 + events.length], true),
    ])
      .then((all) => {
        if (!alive) return
        shapes = all
        layout()
      })
      .catch(() => alive && setPlain(true))

    const still = calmMotion()
    let touchX = -999
    let touchY = -999
    let power = 0
    const touch = (e: PointerEvent) => {
      const box = stage.getBoundingClientRect()
      touchX = e.clientX - box.left
      touchY = e.clientY - box.top
      power = 1
    }

    let frame = 0
    function draw(time: number) {
      frame = requestAnimationFrame(draw)
      if (!placed.length || !scene.current) return
      const at = scrollThrough(scene.current) * (steps - 1)
      const i = Math.min(steps - 2, Math.floor(at))
      const part = at - i
      setNow(part < 0.68 ? i : i + 1)
      if (i !== shown) {
        const colours = (s: Shape) => (s === 'scatter' ? flowerColours : s.rgb)
        setFrom(placed[i])
        setTo(placed[i + 1])
        setFromColour(colours(shapes[i]))
        setToColour(colours(shapes[i + 1]))
        shown = i
      }
      power *= 0.95
      gl!.uniform1f(u.mix, Math.min(1, Math.max(0, (part - 0.4) / 0.6)))
      gl!.uniform1f(u.time, still ? 0 : time / 1000)
      gl!.uniform1f(u.size, size)
      gl!.uniform1f(u.ratio, ratio)
      gl!.uniform1f(u.power, power)
      gl!.uniform2f(u.touch, touchX, touchY)
      gl!.clear(gl!.COLOR_BUFFER_BIT)
      gl!.drawArrays(gl!.POINTS, 0, COUNT)
    }
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame)
      if (e.isIntersecting) frame = requestAnimationFrame(draw)
    })
    seen.observe(stage)
    const resized = new ResizeObserver(layout)
    resized.observe(stage)
    const lost = () => setPlain(true)
    canvas.addEventListener('webglcontextlost', lost)
    stage.addEventListener('pointermove', touch)
    stage.addEventListener('pointerdown', touch)
    return () => {
      alive = false
      cancelAnimationFrame(frame)
      seen.disconnect()
      resized.disconnect()
      canvas.removeEventListener('webglcontextlost', lost)
      stage.removeEventListener('pointermove', touch)
      stage.removeEventListener('pointerdown', touch)
    }
  }, [lang, steps])

  return (
    <div className="design wide t-swarm">
      <div className="swarm-scene" ref={scene} style={{ height: `${steps * 100}svh` }}>
        <div className="swarm-stage">
          <canvas ref={canvasRef} aria-hidden="true" />
          {/* The petals copy these drawings. They are only shown when the phone cannot draw petals. */}
          <div className={`sources ${plain ? 'plain' : ''}`} ref={sources} data-now={now} aria-hidden="true">
            <svg viewBox="14 0 132 262">
              <Groom />
            </svg>
            <svg viewBox="14 0 132 262">
              <Bride />
            </svg>
            {events.map((e) => (
              <EventDoodle key={e.id} id={e.id} />
            ))}
            <Couple />
          </div>
          {captions.map((c, i) => (
            <div key={i} className={`caption ${i === now ? 'on' : ''}`} inert={i !== now}>
              {c}
            </div>
          ))}
          <Player lang={lang} playing={auto.playing} onPlay={auto.toggle} sound={dhol.on} onSound={dhol.toggle} />
        </div>
      </div>

      <section className="swarm-plan">
        <h2>{words.eventsTitle[lang]}</h2>
        <ol>
          {events.map((e) => (
            <li key={e.id}>
              <EventDoodle id={e.id} />
              <h3>{e.name[lang]}</h3>
              <p>
                <b>{e.date[lang]}</b>
              </p>
              <p>{e.time[lang]}</p>
              <p>{e.venue[lang]}</p>
              <Directions event={e} lang={lang} />
            </li>
          ))}
        </ol>
      </section>
      <section className="swarm-count">
        <Countdown lang={lang} />
      </section>
      <Wishes lang={lang} />
      <Rsvp lang={lang} />
    </div>
  )
}
