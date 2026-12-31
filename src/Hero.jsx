import { useEffect, useRef } from 'react'
import { LINKS, Icon } from './contact-data.jsx'
import Logo from './Logo.jsx'
import portrait from './assets/portrait.webp'
import biker from './assets/biker.webp'

export default function Hero() {
  const hero = useRef(null)
  const stage = useRef(null)
  const lens = useRef({ x: 0, y: 0, r: 0, tx: 0, ty: 0, tr: 0, raf: 0 })
  const hit = useRef(null)

  // Silhouette of both photos, used to show the bubble only over the character.
  useEffect(() => {
    const c = document.createElement('canvas')
    c.width = 240
    c.height = 347
    const g = c.getContext('2d', { willReadFrequently: true })
    Promise.all([portrait, biker].map((src) => { const i = new Image(); i.src = src; return i.decode().then(() => i) }))
      .then((imgs) => { imgs.forEach((i) => g.drawImage(i, 0, 0, c.width, c.height)); hit.current = g })
      .catch(() => {})
  }, [])

  const run = () => {
    const l = lens.current
    if (l.raf) return
    const calm = matchMedia('(prefers-reduced-motion: reduce)').matches
    const ease = calm ? 1 : 0.16
    const tick = (now) => {
      const dx = (l.tx - l.x) * ease
      const dy = (l.ty - l.y) * ease
      l.x += dx
      l.y += dy
      l.r += (l.tr - l.r) * ease
      // Water feel: the bubble breathes and stretches in the direction it moves.
      const wobble = calm ? 0 : Math.sin(now / 260) * 0.045
      const stretch = calm ? 0 : Math.max(-0.14, Math.min(0.14, (Math.abs(dx) - Math.abs(dy)) / 120))
      const s = stage.current.style
      s.setProperty('--x', `${l.x}px`)
      s.setProperty('--y', `${l.y}px`)
      s.setProperty('--rx', `${Math.max(0.1, l.r * (1 + wobble + stretch))}px`)
      s.setProperty('--ry', `${Math.max(0.1, l.r * (1 - wobble - stretch))}px`)
      const still = l.tr === 0 && l.r < 0.5
      const settled = calm && Math.abs(l.tx - l.x) + Math.abs(l.ty - l.y) < 0.5
      l.raf = still || settled ? 0 : requestAnimationFrame(tick)
    }
    l.raf = requestAnimationFrame(tick)
  }

  // Text drifts a few pixels opposite to the pointer while it is on the character.
  const drift = (x, y) => {
    hero.current.style.setProperty('--px', `${x * -24}px`)
    hero.current.style.setProperty('--py', `${y * -16}px`)
  }

  // Mouse: hover. Touch: hold and drag. Clicking or tapping never swaps the image.
  const move = (e) => {
    const b = stage.current.getBoundingClientRect()
    const l = lens.current
    l.tx = e.clientX - b.left
    l.ty = e.clientY - b.top
    if (l.r < 1) { l.x = l.tx; l.y = l.ty }
    const g = hit.current
    const on = l.tx >= 0 && l.ty >= 0 && l.tx < b.width && l.ty < b.height &&
      (!g || g.getImageData((l.tx / b.width) * 240, (l.ty / b.height) * 347, 1, 1).data[3] > 60)
    drift(on ? l.tx / b.width - 0.5 : 0, on ? l.ty / b.height - 0.5 : 0)
    l.tr = on ? Math.min(175, Math.max(85, b.height * 0.17)) : 0
    run()
  }
  const leave = () => {
    drift(0, 0)
    lens.current.tr = 0
    run()
  }
  useEffect(() => () => { cancelAnimationFrame(lens.current.raf); lens.current.raf = 0 }, [])

  return (
    <section ref={hero} className="hero" aria-labelledby="name" onPointerMove={move} onPointerDown={move} onPointerLeave={leave} onPointerCancel={leave}
      onPointerUp={(e) => e.pointerType === 'touch' && leave()}>

      <header className="top">
        <div className="brand">
          <Logo />
          <span className="rule-v" />
          <span>Saim Dev</span>
        </div>
        <p className="tag">PORTFOLIO<span /></p>
      </header>

      <div className="intro">
        <h1 id="name" aria-label="Saim Dev"><span>SAIM</span><span>DEV</span></h1>
        <p>Web Developer · AI Enthusiast</p>
        <hr />
      </div>

      <div ref={stage} className="stage">
        <img className="base" src={portrait} width="960" height="1386" alt="Saim Dev in a black pinstripe suit" fetchpriority="high" />
        <img className="alt" src={biker} width="960" height="1386" alt="" />
        <div className="clip" aria-hidden="true" style={{ maskImage: `url(${portrait}), url(${biker})`, WebkitMaskImage: `url(${portrait}), url(${biker})` }}>
          <span className="ring" />
        </div>
      </div>

      <footer className="bottom">
        <button type="button" className="scroll" onClick={() => scrollTo({ top: hero.current.offsetTop + hero.current.offsetHeight, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })}>
          <svg viewBox="0 0 24 36" aria-hidden="true"><rect x="3" y="2" width="18" height="32" rx="9"/><path d="M12 8v6"/></svg>
          <span className="rule-v" />Scroll Down
        </button>
        <ul>
          {Object.entries(LINKS).map(([name, url]) => {
            const icon = <Icon name={name} />
            return <li key={name}>{url
              ? <a href={url} target="_blank" rel="noreferrer" aria-label={name}>{icon}</a>
              : <span role="img" aria-label={name}>{icon}</span>}</li>
          })}
        </ul>
      </footer>
    </section>
  )
}
