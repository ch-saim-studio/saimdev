import { useEffect, useState } from 'react'
import Hero from './Hero.jsx'
import About from './About.jsx'
import Work from './work/Work.jsx'
import Skills from './Skills.jsx'
import Contact from './Contact.jsx'
import Blog from './Blog.jsx'
import Footer from './Footer.jsx'
import Navbar from './Navbar.jsx'
import portrait from './assets/portrait.webp'
import biker from './assets/biker.webp'

// Old '#/projects/name' links now have real pages.
const old = location.hash.match(/^#\/(projects\/[a-z0-9-]+|journey)$/)
if (old) location.replace(`/${old[1]}/`)

export default function App() {
  const [pct, setPct] = useState(0)
  const [route, setRoute] = useState(location.hash)
  const [phase, setPhase] = useState('loading')
  useEffect(() => {
    const change = () => setRoute(location.hash)
    addEventListener('hashchange', change)
    return () => removeEventListener('hashchange', change)
  }, [])
  useEffect(() => {
    if (phase === 'loading' || !route.startsWith('#/')) return
    const id = route.slice(2)
    if (!id) { scrollTo(0, 0); return }
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView()
      history.replaceState(null, '', location.pathname) // lets the same link work again
      setRoute('')
    }, 150)
  }, [route, phase === 'loading'])

  useEffect(() => {
    if (phase === 'done') return
    let raf, loaded = false, alive = true
    Promise.all([portrait, biker].map((src) => { const i = new Image(); i.src = src; return i.decode().catch(() => {}) }))
      .then(() => { loaded = true })
    const start = performance.now()
    const time = matchMedia('(prefers-reduced-motion: reduce)').matches ? 300 : 1100
    const tick = (now) => {
      if (!alive) return
      const p = Math.min(loaded ? 100 : 90, Math.round(((now - start) / time) * 100))
      setPct(p)
      if (p < 100) raf = requestAnimationFrame(tick)
      else setPhase('leaving')
    }
    raf = requestAnimationFrame(tick)
    return () => { alive = false; cancelAnimationFrame(raf) }
  }, [])

  useEffect(() => {
    if (phase !== 'leaving') return
    const t = setTimeout(() => setPhase('done'), 700)
    return () => clearTimeout(t)
  }, [phase])

  return (
    <>
      <div className={phase === 'loading' ? 'is-loading' : undefined}><Navbar /><main><Hero /><About /><Work /><Skills /><Blog /><Contact /></main><Footer /></div>
      {phase !== 'done' && (
        <div className={`loader ${phase}`} role="status" aria-label="Loading">
          <p>SAIM<br /><b>DEV</b></p>
          <span className="bar"><i style={{ transform: `scaleX(${pct / 100})` }} /></span>
          <small>{pct}%</small>
        </div>
      )}
    </>
  )
}
