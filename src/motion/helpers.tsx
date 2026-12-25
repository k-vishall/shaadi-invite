import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { motionWords, type Lang } from '../details'
import { startDhol } from './dhol'

/** Splits a name into visible letters. Hindi letters keep their matras: विशाल gives वि, शा, ल. */
export function letters(text: string): string[] {
  if (typeof Intl.Segmenter !== 'function') return [text]
  return [...new Intl.Segmenter('hi', { granularity: 'grapheme' }).segment(text)].map((s) => s.segment)
}

export const calmMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** How far the page has scrolled through a tall element: 0 at its top, 1 at its end */
export function scrollThrough(el: HTMLElement) {
  const room = el.offsetHeight - innerHeight
  return room > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / room)) : 0
}

/**
 * Plays a scroll scene like a video by scrolling slowly. It stops as soon as the guest
 * scrolls, touches or uses the keyboard, and at the end of the scene.
 */
export function useAutoPlay(scene: RefObject<HTMLElement | null>, seconds: number, startNow = true) {
  const [playing, setPlaying] = useState(() => startNow && !calmMotion())
  const stop = useCallback(() => setPlaying(false), [])

  useEffect(() => {
    if (!playing) return
    let frame = 0
    let last = 0
    let y = scrollY
    const tick = (now: number) => {
      const el = scene.current
      if (el) {
        const end = el.offsetTop + el.offsetHeight - innerHeight
        // The page moved some other way, for example with the scroll bar
        if (last && Math.abs(scrollY - y) > 80) {
          stop()
          return
        }
        const delta = last ? Math.min(0.1, (now - last) / 1000) : 0
        y += ((el.offsetHeight - innerHeight) / seconds) * delta
        if (y >= end) {
          scrollTo({ top: end, behavior: 'instant' })
          stop()
          return
        }
        scrollTo({ top: y, behavior: 'instant' })
      }
      last = now
      frame = requestAnimationFrame(tick)
    }
    // A short pause so the first picture can be seen
    const wait = setTimeout(() => (frame = requestAnimationFrame(tick)), 900)
    const byHand = (e: Event) => {
      if (!(e.target instanceof Element && e.target.closest('.player, .lang'))) stop()
    }
    addEventListener('wheel', byHand, { passive: true })
    addEventListener('touchmove', byHand, { passive: true })
    addEventListener('keydown', byHand)
    addEventListener('mousedown', byHand)
    return () => {
      clearTimeout(wait)
      cancelAnimationFrame(frame)
      removeEventListener('wheel', byHand)
      removeEventListener('touchmove', byHand)
      removeEventListener('keydown', byHand)
      removeEventListener('mousedown', byHand)
    }
  }, [playing, scene, seconds, stop])

  const toggle = useCallback(() => {
    setPlaying((p) => {
      const el = scene.current
      // Pressing play at the end starts again from the beginning
      if (!p && el && scrollThrough(el) > 0.985) scrollTo({ top: el.offsetTop, behavior: 'instant' })
      return !p
    })
  }, [scene])
  return { playing, toggle, stop, setPlaying }
}

/** Calls `draw` for every picture while the scene is on screen */
export function useSceneFrame(scene: RefObject<HTMLElement | null>, draw: (progress: number, el: HTMLElement) => void) {
  const latest = useRef(draw)
  latest.current = draw
  useEffect(() => {
    const el = scene.current!
    let frame = 0
    const tick = () => {
      latest.current(scrollThrough(el), el)
      frame = requestAnimationFrame(tick)
    }
    const seen = new IntersectionObserver(([e]) => {
      cancelAnimationFrame(frame)
      if (e.isIntersecting) tick()
    })
    seen.observe(el)
    return () => {
      seen.disconnect()
      cancelAnimationFrame(frame)
    }
  }, [scene])
}

/**
 * Dhol loop with an on/off switch. Browsers only allow sound after a tap, so it starts off.
 * It also stops when the scene leaves the screen, because the switch leaves with it.
 */
export function useDhol(scene: RefObject<HTMLElement | null>) {
  const [on, setOn] = useState(false)
  const stopSound = useRef<(() => void) | null>(null)
  useEffect(() => {
    if (!on) return
    stopSound.current = startDhol()
    const hide = () => document.hidden && setOn(false)
    document.addEventListener('visibilitychange', hide)
    const seen = new IntersectionObserver(([e]) => !e.isIntersecting && setOn(false))
    if (scene.current) seen.observe(scene.current)
    return () => {
      seen.disconnect()
      stopSound.current?.()
      document.removeEventListener('visibilitychange', hide)
    }
  }, [on, scene])
  return { on, toggle: () => setOn((o) => !o) }
}

export function PlayIcon({ playing }: { playing: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d={playing ? 'M6 4h4v16H6zM14 4h4v16h-4z' : 'M7 3.5v17l14-8.5z'} fill="currentColor" />
    </svg>
  )
}

export function SoundIcon({ on }: { on: boolean }) {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 9v6h4l6 5V4L7 9z" fill="currentColor" />
      <path d={on ? 'M16 8q4 4 0 8M18.5 5q7 7 0 14' : 'M16 9l6 6M22 9l-6 6'} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

/** Round play and music buttons at the bottom of the screen */
export function Player({ lang, playing, onPlay, sound, onSound }: { lang: Lang; playing: boolean; onPlay: () => void; sound: boolean; onSound: () => void }) {
  return (
    <div className="player">
      <button onClick={onPlay} aria-label={(playing ? motionWords.pause : motionWords.play)[lang]}>
        <PlayIcon playing={playing} />
      </button>
      <button onClick={onSound} aria-label={(sound ? motionWords.soundOff : motionWords.soundOn)[lang]}>
        <SoundIcon on={sound} />
      </button>
    </div>
  )
}
