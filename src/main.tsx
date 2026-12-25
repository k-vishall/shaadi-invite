import { StrictMode, Suspense, useEffect, useLayoutEffect, useState } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource/yatra-one'
import '@fontsource/mukta/400.css'
import '@fontsource/mukta/600.css'
import './styles.css'
import { couple, defaultLang, gallery, words, type Lang } from './details'
import { designs } from './designs'
import { Gallery } from './Gallery'

function savedLang(): Lang {
  try {
    const value = localStorage.getItem('shaadi-lang')
    return value === 'en' || value === 'hi' ? value : defaultLang
  } catch {
    return defaultLang
  }
}

/** The address ends in #/3 for design 3. No number means the main page. */
const designInAddress = () => designs.find((d) => d.id === Number(location.hash.replace(/^#\/?/, '')))

function App() {
  const [lang, setLang] = useState<Lang>(savedLang)
  const [design, setDesign] = useState(designInAddress)

  useEffect(() => {
    const update = () => setDesign(designInAddress())
    window.addEventListener('hashchange', update)
    return () => window.removeEventListener('hashchange', update)
  }, [])

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [design])

  useEffect(() => {
    document.documentElement.lang = lang
    document.title = `${couple.groom[lang]} ${words.and[lang]} ${couple.bride[lang]}${design ? `: ${design.name[lang]}` : ''}`
    try {
      localStorage.setItem('shaadi-lang', lang)
    } catch {
      // Not saving the language choice is harmless
    }
  }, [lang, design])

  return (
    <>
      {design && (
        <a className="back" href="#/" aria-label={gallery.all[lang]}>
          ‹ {design.id}/{designs.length}
        </a>
      )}
      <div className="lang" role="group" aria-label="Language / भाषा">
        <button aria-pressed={lang === 'en'} onClick={() => setLang('en')}>
          EN
        </button>
        <button aria-pressed={lang === 'hi'} onClick={() => setLang('hi')}>
          हिं
        </button>
      </div>

      {design ? (
        <Suspense fallback={<div className="design" />}>
          <design.Page key={design.id} lang={lang} />
          <Review lang={lang} id={design.id} />
        </Suspense>
      ) : (
        <Gallery lang={lang} />
      )}
    </>
  )
}

/** Family feedback box under each design. Remove it when the final design is chosen. */
function Review({ lang, id }: { lang: Lang; id: number }) {
  const design = designs[id - 1]
  const previous = id === 1 ? designs.length : id - 1
  const next = id === designs.length ? 1 : id + 1
  const message = `${gallery.message[lang]} ${id} (${design.name[lang]}) ❤`
  return (
    <aside className="review">
      <h2>{gallery.ask[lang]}</h2>
      <p>
        {gallery.design[lang]} {id}: {design.name[lang]}
      </p>
      <a className="btn" href={`https://wa.me/?text=${encodeURIComponent(message)}`} target="_blank" rel="noreferrer">
        {gallery.like[lang]}
      </a>
      <nav aria-label={gallery.all[lang]}>
        <a href={`#/${previous}`}>
          {gallery.previous[lang]} ({previous})
        </a>
        <a href="#/">{gallery.all[lang]}</a>
        <a href={`#/${next}`}>
          {gallery.next[lang]} ({next})
        </a>
      </nav>
    </aside>
  )
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
