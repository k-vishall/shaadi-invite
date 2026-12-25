/*
 * A small dhol and tumbi loop made in the browser, so there is no music file and no
 * copyright to worry about. 120 beats a minute: one beat is exactly half a second,
 * which is what the title film is cut to.
 */
export const BEAT = 0.5
const STEP = BEAT / 2

type Out = { audio: BaseAudioContext; to: AudioNode; noise: AudioBuffer }

function envelope({ audio, to }: Out, at: number, peak: number, length: number) {
  const gain = audio.createGain()
  gain.gain.setValueAtTime(peak, at)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + length)
  gain.connect(to)
  return gain
}

/** Low side of the dhol */
function dha(out: Out, at: number, peak: number) {
  const tone = out.audio.createOscillator()
  tone.frequency.setValueAtTime(150, at)
  tone.frequency.exponentialRampToValueAtTime(58, at + 0.12)
  tone.connect(envelope(out, at, peak, 0.34))
  tone.start(at)
  tone.stop(at + 0.36)
  // Small phone speakers cannot play the low note, so a higher one is mixed in
  const skin = out.audio.createOscillator()
  skin.type = 'triangle'
  skin.frequency.setValueAtTime(330, at)
  skin.frequency.exponentialRampToValueAtTime(170, at + 0.1)
  skin.connect(envelope(out, at, peak * 0.45, 0.16))
  skin.start(at)
  skin.stop(at + 0.18)
}

/** High side of the dhol, hit with the thin stick */
function na(out: Out, at: number, peak: number) {
  const hit = out.audio.createBufferSource()
  hit.buffer = out.noise
  const band = out.audio.createBiquadFilter()
  band.type = 'bandpass'
  band.frequency.value = 1900
  band.Q.value = 1.4
  hit.connect(band).connect(envelope(out, at, peak, 0.09))
  hit.start(at)
  hit.stop(at + 0.1)
  const ring = out.audio.createOscillator()
  ring.type = 'triangle'
  ring.frequency.value = 430
  ring.connect(envelope(out, at, peak * 0.4, 0.08))
  ring.start(at)
  ring.stop(at + 0.09)
}

/** One-string pluck */
function tumbi(out: Out, at: number, semitones: number, peak: number) {
  const string = out.audio.createOscillator()
  string.type = 'sawtooth'
  string.frequency.value = 293.66 * 2 ** (semitones / 12)
  const tone = out.audio.createBiquadFilter()
  tone.type = 'lowpass'
  tone.frequency.setValueAtTime(3200, at)
  tone.frequency.exponentialRampToValueAtTime(700, at + 0.16)
  string.connect(tone).connect(envelope(out, at, peak, 0.2))
  string.start(at)
  string.stop(at + 0.22)
}

// Eight steps to a bar. D = low hit, n = high hit, B = both, . = rest
const BARS = ['Bnn.nDB.', 'Bnn.nDBn']
const TUNE = [0, 12, 0, 7, 0, 12, 10, 7, 0, 12, 0, 7, 5, 7, 5, 3]

export function playStep(out: Out, step: number, at: number) {
  const bar = Math.floor(step / 8)
  const hit = BARS[bar % 2][step % 8]
  // A little swing on every second step
  const time = at + (step % 2 ? STEP * 0.14 : 0)
  if (hit === 'D' || hit === 'B') dha(out, time, step % 8 === 0 ? 0.8 : 0.62)
  if (hit === 'n' || hit === 'B') na(out, time, 0.3)
  // The tune joins after two bars
  if (bar >= 2) tumbi(out, time, TUNE[step % 16], 0.07)
}

export function makeOut(audio: BaseAudioContext): Out {
  const squash = audio.createDynamicsCompressor()
  const volume = audio.createGain()
  volume.gain.value = 0.9
  squash.connect(volume).connect(audio.destination)
  const noise = audio.createBuffer(1, Math.ceil(audio.sampleRate * 0.1), audio.sampleRate)
  const data = noise.getChannelData(0)
  for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1
  return { audio, to: squash, noise }
}

/** Starts the loop. `position` is how many seconds into the film we are, so picture and sound stay together. */
export function startDhol(position = 0): () => void {
  let audio: AudioContext
  try {
    audio = new AudioContext()
  } catch {
    return () => {}
  }
  const out = makeOut(audio)
  let step = Math.ceil(position / STEP)
  const zero = audio.currentTime + 0.06 - position
  const schedule = () => {
    while (zero + step * STEP < audio.currentTime + 0.35) {
      const at = zero + step * STEP
      if (at >= audio.currentTime) playStep(out, step, at)
      step++
    }
  }
  schedule()
  const timer = setInterval(schedule, 90)
  return () => {
    clearInterval(timer)
    void audio.close()
  }
}
