import { useEffect, useRef } from 'react'
import { POSTS, DATE, DATE_TEXT, minutes } from './site/posts.js'
import './blog.css'

export default function Blog() {
  const root = useRef(null)
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) }
    }), { threshold: 0.15 })
    root.current.querySelectorAll('.sk-reveal').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [])

  return (
    <section ref={root} id="blog" className="blog" aria-labelledby="blog-title">
      <header className="sk-reveal">
        <p className="blog-label">Insights &amp; Ideas / 04</p>
        <h2 id="blog-title">Thoughts behind <i>the code.</i></h2>
        <p>Sharing what I learn about development, technology, and building digital experiences.</p>
      </header>
      <div className="blog-grid">
        {POSTS.map((p, i) => (
          <article className="sk-reveal" key={p.slug} style={{ '--i': i }}>
            <p className="blog-label">{p.category}</p>
            <h3><a href={`/blog/${p.slug}/`}>{p.title}</a></h3>
            <p>{p.description}</p>
            <footer><time dateTime={DATE}>{DATE_TEXT}</time><span>{minutes(p)} min read</span></footer>
            <span className="read" aria-hidden="true">Read Article →</span>
          </article>
        ))}
      </div>
      <a className="journey" href="/blog/">All articles →</a>
      <a className="journey" href="/journey/">Read about my journey →</a>
    </section>
  )
}
