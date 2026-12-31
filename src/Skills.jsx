import { useEffect, useRef } from 'react'
import html from 'devicon/icons/html5/html5-original.svg'
import css from 'devicon/icons/css3/css3-original.svg'
import js from 'devicon/icons/javascript/javascript-original.svg'
import python from 'devicon/icons/python/python-original.svg'
import csharp from 'devicon/icons/csharp/csharp-original.svg'
import './skills.css'

const icon = (body) => `data:image/svg+xml,${encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${body}</svg>`)}`
const ai = icon('<path fill="#7c3aed" d="M10 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM18 14l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/>')
const responsive = icon('<g fill="none" stroke="#0e7490" stroke-width="1.6" stroke-linejoin="round"><rect x="2" y="4" width="15" height="11" rx="1.5"/><path d="M6 19h7M9.5 15v4"/><rect x="15" y="9" width="7" height="12" rx="1.5" fill="#cffafe"/></g>')

const GROUPS = [
  ['Web Development', [
    ['HTML & CSS', 'Frontend development.', [html, css]],
    ['JavaScript', 'Interactive web experiences.', [js]],
    ['Responsive Web Development', 'Websites for desktop and mobile.', [responsive]],
  ]],
  ['Programming & AI', [
    ['Python', 'Programming and automation.', [python]],
    ['C#', 'Programming fundamentals.', [csharp]],
    ['AI Integration', 'Building AI-powered applications.', [ai]],
  ]],
]

export default function Skills() {
  const root = useRef(null)

  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.2 })
    root.current.querySelectorAll('.sk-reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  let n = 0
  return (
    <section ref={root} id="skills" className="skills" aria-labelledby="skills-title">
      <div className="sk-intro sk-reveal">
        <p className="sk-label">Skills / 03</p>
        <h2 id="skills-title">My Toolkit</h2>
        <p className="sk-sub">Technologies I use to bring ideas to life.</p>
      </div>
      <div>
        {GROUPS.map(([group, items]) => (
          <div className="sk-group" key={group}>
            <h3 className="sk-reveal">{group}</h3>
            <ul>
              {items.map(([name, text, icons]) => (
                <li className="sk-reveal" key={name} style={{ '--i': n % 3 }}>
                  <small>{String(++n).padStart(2, '0')}</small>
                  <div><h4>{name}</h4><p>{text}</p></div>
                  <span className="sk-icons" aria-hidden="true">{icons.map((src) => <img key={src} src={src} alt="" width="30" height="30" />)}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}
