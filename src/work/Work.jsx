import { useEffect, useRef, useState } from 'react'
import projects from './data.js'
import './work.css'

const lowPower = () =>
  location.hash === '#lite' || (navigator.deviceMemory || 8) <= 2 || (navigator.hardwareConcurrency || 8) <= 2 || navigator.connection?.saveData

export default function Work() {
  const host = useRef(null), globe = useRef(null)
  const [active, setActive] = useState(0)
  const [lite, setLite] = useState(lowPower)
  const p = projects[active]

  useEffect(() => {
    if (lite) return
    let gone = false
    // Three.js and the textures load only when the section is close.
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return
      io.disconnect()
      import('./globe.js').then(({ default: create }) => {
        if (!gone) globe.current = create(host.current, projects, { onHover: setActive, calm: matchMedia('(prefers-reduced-motion: reduce)').matches })
      }).catch(() => setLite(true))
    }, { rootMargin: '300px' })
    io.observe(host.current)
    return () => { gone = true; io.disconnect(); globe.current?.destroy(); globe.current = null }
  }, [lite])

  const tilt = (e) => {
    if (e.pointerType !== 'mouse' || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const b = e.currentTarget.getBoundingClientRect(), s = e.currentTarget.style
    s.setProperty('--ry', `${((e.clientX - b.left) / b.width - 0.5) * 7}deg`)
    s.setProperty('--rx', `${(0.5 - (e.clientY - b.top) / b.height) * 7}deg`)
  }
  const untilt = (e) => { e.currentTarget.style.setProperty('--rx', '0deg'); e.currentTarget.style.setProperty('--ry', '0deg') }

  const choose = (i) => { setActive(i); globe.current?.focus(i) }

  return (
    <section id="work" className="work" aria-labelledby="work-title">
      <header>
        <p className="work-label">Work / 02</p>
        <h2 id="work-title">Selected <i className="dot">Works.</i></h2>
        <p>A collection of ideas turned into digital experiences.</p>
      </header>

      <div className="work-stage">
        {!lite && (
          <div>
            <div ref={host} className="work-globe" aria-hidden="true" />
            <p className="work-hint">Drag to rotate. Hover or tap a project.</p>
          </div>
        )}
        <div className="work-panel" onPointerMove={tilt} onPointerLeave={(e) => { untilt(e); globe.current?.release() }}>
          <article className="work-card" aria-live="polite">
            <div className="work-shot" key={p.img}>
              <img src={p.img} alt={`Screenshot of ${p.name}`} width="1200" height="600" loading="lazy" />
            </div>
            <div className="work-info" key={p.name}>
              <small>{String(active + 1).padStart(2, '0')} / {String(projects.length).padStart(2, '0')}</small>
              {p.status && <span className="status">{p.status}</span>}
              <h3>{p.name}</h3>
              <p>{p.text}</p>
              <a className="more" href={`/projects/${p.name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}/`}>Read about this project →</a>
              {p.tech.length > 0 && <ul>{p.tech.map((t) => <li key={t}>{t}</li>)}</ul>}
            </div>
            <footer>
              {p.url
                ? <a href={p.url} target="_blank" rel="noreferrer">View Project ↗</a>
                : <span className="soon">{p.status ? 'Design preview, not live yet' : 'Live link not available yet'}</span>}
              <div>
                <button type="button" aria-label="Previous project" onClick={() => choose((active + projects.length - 1) % projects.length)}>←</button>
                <button type="button" aria-label="Next project" onClick={() => choose((active + 1) % projects.length)}>→</button>
              </div>
            </footer>
          </article>
        </div>
      </div>

      <a className="all-projects" href="/projects/">See every project page →</a>

      <div className="work-index" onPointerLeave={() => globe.current?.release()}>
        {projects.map((x, i) => (
          <button key={x.name} type="button" aria-pressed={i === active}
            onClick={() => choose(i)} onPointerEnter={(e) => e.pointerType === 'mouse' && choose(i)} onBlur={() => globe.current?.release()}>
            <small>{String(i + 1).padStart(2, '0')}</small>{x.name}{x.status && <em>{x.status}</em>}
          </button>
        ))}
      </div>
    </section>
  )
}
