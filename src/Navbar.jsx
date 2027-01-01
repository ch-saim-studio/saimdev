import { useEffect, useRef, useState } from 'react'
import './navbar.css'
import Logo from './Logo.jsx'


export default function Navbar() {
  const [show, setShow] = useState(false)
  const [active, setActive] = useState('home')
  const [open, setOpen] = useState(false) // phone menu
  useEffect(() => { if (!show) setOpen(false) }, [show])
  useEffect(() => {
    const esc = (e) => e.key === 'Escape' && setOpen(false)
    addEventListener('keydown', esc)
    return () => removeEventListener('keydown', esc)
  }, [])
  const lock = useRef(0) // keeps the bar visible while a clicked link is scrolling

  useEffect(() => {
    let last = scrollY, timer
    const onScroll = () => {
      const y = scrollY
      const past = y > innerHeight * 0.8
      const reached = (id) => { const el = document.getElementById(id); return el && y >= el.offsetTop - innerHeight * 0.4 }
      setActive(reached('contact') ? 'contact' : reached('blog') ? 'blog' : reached('skills') ? 'skills' : reached('work') ? 'work' : reached('about') ? 'about' : 'home')
      if (Date.now() < lock.current) {
        lock.current = Date.now() + 200
        setShow(past)
      } else if (!past) setShow(false)
      else if (y < innerHeight * 1.2) setShow(true)
      else if (Math.abs(y - last) > 4) setShow(y < last)
      last = y
    }
    // Bring the bar back shortly after scrolling stops at the end of the page.
    const onEnd = () => {
      clearTimeout(timer)
      timer = setTimeout(() => { if (scrollY + innerHeight >= document.body.scrollHeight - 4) setShow(true) }, 200)
    }
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    addEventListener('scroll', onEnd, { passive: true })
    return () => { clearTimeout(timer); removeEventListener('scroll', onScroll); removeEventListener('scroll', onEnd) }
  }, [])

  // The glass pill slides under the current section's link.
  const links = useRef(null)
  const [pill, setPill] = useState({ left: 0, width: 0 })
  useEffect(() => {
    const measure = () => {
      const a = links.current.querySelector('[aria-current]')
      if (a) setPill({ left: a.offsetLeft, width: a.offsetWidth })
    }
    measure()
    document.fonts?.ready.then(measure)
    addEventListener('resize', measure)
    return () => removeEventListener('resize', measure)
  }, [active])

  // Liquid lens: a displacement map shaped like the capsule bends the page near its edges.
  const bar = useRef(null)
  const [lens, setLens] = useState(null)
  useEffect(() => {
    if (!/Chrome\//.test(navigator.userAgent)) return // other browsers keep the frosted glass
    const build = () => {
      const w = bar.current.offsetWidth, h = bar.current.offsetHeight, r = h / 2, band = 14
      const c = document.createElement('canvas')
      c.width = w; c.height = h
      const g = c.getContext('2d'), img = g.createImageData(w, h)
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const dx = x + 0.5 - Math.min(Math.max(x + 0.5, r), w - r), dy = y + 0.5 - r
        const d = Math.hypot(dx, dy) || 1
        const t = Math.max(0, 1 - Math.max(0, r - d) / band) ** 2
        const i = (y * w + x) * 4
        img.data.set([128 - (dx / d) * t * 127, 128 - (dy / d) * t * 127, 128, 255], i)
      }
      g.putImageData(img, 0, 0)
      setLens({ w, h, map: c.toDataURL() })
    }
    const ro = new ResizeObserver(build)
    ro.observe(bar.current)
    return () => ro.disconnect()
  }, [])

  const shine = (e) => {
    const b = e.currentTarget.getBoundingClientRect()
    e.currentTarget.style.setProperty('--mx', `${e.clientX - b.left}px`)
  }

  const go = (id) => (e) => {
    e.preventDefault()
    setOpen(false)
    lock.current = Date.now() + 400
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const top = id === 'home' ? 0 : document.getElementById(id).offsetTop
    scrollTo({ top, behavior: calm ? 'auto' : 'smooth' })
  }

  const link = (id, label) => (
    <a href={`#${id}`} onClick={go(id)} aria-current={active === id ? 'location' : undefined}>{label}</a>
  )

  return (
    <nav ref={bar} className={`nav${show ? ' show' : ''}${lens ? ' lens' : ''}`} aria-label="Main" onFocus={() => setShow(true)} onPointerMove={shine}>
      {lens && (
        <svg className="nav-filter" aria-hidden="true">
          <filter id="liquid" filterUnits="userSpaceOnUse" x="0" y="0" width={lens.w} height={lens.h} colorInterpolationFilters="sRGB">
            <feGaussianBlur in="SourceGraphic" stdDeviation="0.6" result="soft" />
            <feImage href={lens.map} x="0" y="0" width={lens.w} height={lens.h} result="map" />
            <feDisplacementMap in="soft" in2="map" scale="36" xChannelSelector="R" yChannelSelector="G" />
            <feColorMatrix type="saturate" values="1.7" />
          </filter>
        </svg>
      )}
      <a className="nav-brand" href="#home" onClick={go('home')} aria-label="Saim Dev, back to top"><Logo /><span>Saim Dev</span></a>
      <button type="button" className="nav-menu" aria-expanded={open} aria-controls="nav-links" onClick={() => setOpen((v) => !v)}>{open ? 'Close' : 'Menu'}</button>
      <div id="nav-links" className={`nav-links${open ? ' open' : ''}`} ref={links}>
        <span className="nav-pill" style={{ width: pill.width, transform: `translateX(${pill.left}px)` }} />
        {link('home', 'Home')}
        {link('about', 'About')}
        {link('work', 'Projects')}
        {link('skills', 'Skills')}
        {link('blog', 'Blog')}
      </div>
      <a className="nav-cta" href="#contact" onClick={go('contact')}>Contact</a>
    </nav>
  )
}

