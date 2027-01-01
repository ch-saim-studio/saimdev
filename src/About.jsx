import { useEffect, useRef } from 'react'
import html from 'devicon/icons/html5/html5-original.svg'
import css from 'devicon/icons/css3/css3-original.svg'
import js from 'devicon/icons/javascript/javascript-original.svg'
import ts from 'devicon/icons/typescript/typescript-original.svg'
import python from 'devicon/icons/python/python-original.svg'
import csharp from 'devicon/icons/csharp/csharp-original.svg'
import cpp from 'devicon/icons/cplusplus/cplusplus-original.svg'
import './about.css'

// AI has no official brand mark, so it gets its own spark icon.
const ai = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="#7c3aed"><path d="M10 3l2 6 6 2-6 2-2 6-2-6-6-2 6-2zM18 14l1 3 3 1-3 1-1 3-1-3-3-1 3-1z"/></svg>')}`

const TECH = [['HTML', html], ['CSS', css], ['JavaScript', js], ['TypeScript', ts], ['Python', python], ['C++', cpp], ['C#', csharp], ['AI & Machine Learning', ai]]

// Types the text letter by letter. All letters hold their space, so nothing jumps.
function Typed({ text, start = 0, step = 0.03 }) {
  let n = 0
  return (
    <>
      <span className="sr">{text}</span>
      <span aria-hidden="true">
        {text.split(' ').map((word, w) => (
          <span key={w}>
            <span className="word">{[...word].map((ch, i) => <span key={i} className="ch" style={{ '--d': `${start + n++ * step}s`, '--s': `${step}s` }}>{ch}</span>)}</span>{' '}
          </span>
        ))}
      </span>
    </>
  )
}

export default function About() {
  const root = useRef(null)

  useEffect(() => {
    // Each block animates when it reaches the screen.
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.25 })
    root.current.querySelectorAll(':scope > div').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section ref={root} id="about" className="about" aria-labelledby="about-title">
      <div className="about-left">
        <span className="about-number" aria-hidden="true">01</span>
        <p className="about-label">About / 01</p>
        <h2 id="about-title">
          <div><Typed text="A Developer." start={0.3} step={0.07} /></div>
          <div className="dot"><Typed text="A Creator." start={1.3} step={0.07} /></div>
        </h2>
        <p className="about-sub">Web Developer &amp; AI Enthusiast</p>
        <p className="about-years"><strong>2 years</strong> of experience building websites and digital projects</p>
        <span className="about-rule" aria-hidden="true" />
      </div>

      <div className="about-right">
        <p className="about-lead"><Typed text="I’m Saim Ali, a web developer and AI enthusiast who enjoys turning ideas into websites and digital projects." start={0.9} step={0.022} /></p>
        <p>My journey began with learning the basics of programming. Since then, building has been my way of learning: each project gives me a new problem to solve and a chance to improve on the last one.</p>
        <p>I’m especially interested in modern web technologies and artificial intelligence, and in how the two can come together to make websites smarter and more useful.</p>
        <h3 className="about-local">Web development in Hasilpur</h3>
        <p>I’m based in Hasilpur, Punjab, Pakistan, and I offer website development for local businesses and individuals: responsive website design, web apps and AI-powered features. <a href="#contact">Tell me about your project</a>.</p>
      </div>

      <div className="about-tech">
        <h3>Languages &amp; Technologies</h3>
        <ul>
          {TECH.map(([name, icon], i) => <li key={name} style={{ '--i': i }}><img src={icon} alt="" width="36" height="36" /><span>{name}</span></li>)}
        </ul>
      </div>
    </section>
  )
}
