// Writes a real HTML page for every article, plus the sitemap.
import { POSTS, DATE, DATE_TEXT, minutes } from './src/site/posts.js'
import { SITE_URL, NAV, LINKS, GOOGLE_VERIFICATION } from './src/site/config.js'
import { footerHTML } from './src/site/footer.js'
import { buildSync } from 'esbuild'

// Project text and screenshots come from the same file the globe uses.
const bundle = buildSync({ entryPoints: ['src/pages/details.js'], bundle: true, write: false, format: 'esm', loader: { '.webp': 'base64' } })
const { PROJECTS, DETAILS } = await import('data:text/javascript;base64,' + Buffer.from(bundle.outputFiles[0].text).toString('base64'))

const SEO = {
  'professional-website-every-device': 'How to Build a Professional, Responsive Website',
  'learning-python-to-exploring-ai': 'From Learning Python to Exploring AI',
  'how-ai-is-changing-web-development': 'How AI Is Changing Web Development',
}
const RELATED = {
  'professional-website-every-device': ['/projects/shaheen-school-app/', 'See a school website I built'],
  'learning-python-to-exploring-ai': ['/projects/', 'See the projects I have built'],
  'how-ai-is-changing-web-development': ['/projects/punjab-ai/', 'See Punjab AI, my chat project'],
}

const base = (process.env.SITE_URL || SITE_URL).replace(/\/$/, '')
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/"/g, '&quot;')
const id = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-')

// Shared head, header and footer for every static page.
function shell({ path, title, description, image = '/share.png', type = 'website', crumbs, ld = [], body, nav }) {
  const url = base + path
  const list = { '@type': 'BreadcrumbList', itemListElement: [['Home', '/'], ...crumbs].map(([name, p], i) => ({ '@type': 'ListItem', position: i + 1, name, item: base + p })) }
  return `<!doctype html><html lang="en" id="top"><head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title><meta name="description" content="${esc(description)}"><meta name="robots" content="index,follow"><link rel="canonical" href="${url}">
<meta property="og:type" content="${type}"><meta property="og:site_name" content="Saim Dev"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(description)}"><meta property="og:url" content="${url}"><meta property="og:image" content="${base + image}">
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(description)}"><meta name="twitter:image" content="${base + image}">
<link rel="icon" href="/logo.png"><link rel="preload" href="/fonts/serif.woff2" as="font" type="font/woff2" crossorigin><link rel="preload" href="/fonts/sans.woff2" as="font" type="font/woff2" crossorigin><link rel="stylesheet" href="/blog.css"><link rel="stylesheet" href="/site.css">
<script type="application/ld+json">${JSON.stringify({ '@context': 'https://schema.org', '@graph': [...ld, list] })}</script></head><body>
<header class="top"><a class="brand" href="/"><img src="/logo.png" alt="Saim Dev logo" width="38" height="38">Saim Dev</a><nav aria-label="Main">${NAV.map(([n, h]) => `<a href="${h}"${n === nav ? ' aria-current="page"' : ''}>${n}</a>`).join('')}</nav></header>
<main>${body}</main><footer class="ft">${footerHTML()}</footer></body></html>`
}

const person = { '@type': 'Person', '@id': `${base}/#saim`, name: 'Saim Ali', url: `${base}/`, jobTitle: 'Web Developer & AI Enthusiast' }
const cards = (items) => items.map(([href, small, name, text]) => `<a href="${href}"><small>${small}</small>${esc(name)}<span>${esc(text)}</span></a>`).join('')

function article(p) {
  const path = `/blog/${p.slug}/`
  return shell({
    path, nav: 'Blog', type: 'article', title: `${SEO[p.slug]} | Saim Dev`, description: p.description,
    crumbs: [['Blog', '/blog/'], [SEO[p.slug], path]],
    ld: [{ '@type': 'Article', headline: p.title, description: p.description, image: `${base}/share.png`, datePublished: DATE, dateModified: DATE, articleSection: p.category, author: person, mainEntityOfPage: base + path }],
    body: `<article><p class="kicker">${p.category}</p><h1>${esc(p.title)}</h1>
<p class="meta">By Saim Ali · <time datetime="${DATE}">${DATE_TEXT}</time> · ${minutes(p)} min read</p><p class="intro">${p.intro}</p>
<nav class="toc" aria-label="Table of contents"><h2>In this article</h2><ol>${p.sections.map(([t]) => `<li><a href="#${id(t)}">${t}</a></li>`).join('')}</ol></nav>
${p.sections.map(([t, ...ps], i) => `<section id="${id(t)}"><h2>${i + 1}. ${t}</h2>${ps.map((x) => `<p>${x}</p>`).join('')}</section>`).join('')}
<section><h2>Conclusion</h2><p>${p.conclusion}</p><p><a href="${RELATED[p.slug][0]}">${RELATED[p.slug][1]}</a> or <a href="/#/contact">tell me about your website</a>.</p></section>
<div class="author"><img src="/logo.png" alt="" width="52" height="52" loading="lazy"><div><strong>Saim Ali</strong><span>Web Developer &amp; AI Enthusiast, Hasilpur</span></div></div></article>
<aside class="related"><h2>Related articles</h2>${cards(POSTS.filter((o) => o !== p).map((o) => [`/blog/${o.slug}/`, o.category, o.title, o.description]))}</aside>`,
  })
}

function project(p, i) {
  const path = `/projects/${p.slug}/`, d = DETAILS[p.slug], next = PROJECTS[(i + 1) % PROJECTS.length]
  return shell({
    path, nav: 'Projects', image: `${path}cover.webp`, title: `${p.name} | Project by Saim Dev`,
    description: p.text.length > 160 ? p.text.slice(0, 157).replace(/\s+\S*$/, '') + '…' : p.text,
    crumbs: [['Projects', '/projects/'], [p.name, path]],
    body: `<article><p class="kicker">Project${p.status ? ` · ${p.status}` : ''}</p><h1>${esc(p.name)}</h1><p class="intro">${esc(p.text)}</p>
<img class="shot" src="${path}cover.webp" alt="Screenshot of the ${esc(p.name)} project" width="1200" height="600">
<h2>What’s in it</h2><ul>${d.points.map((x) => `<li>${esc(x)}</li>`).join('')}</ul>
${p.tech.length ? `<h2>Built with</h2><p>${p.tech.join(', ')}</p>` : ''}${p.url ? `<p><a class="pill" href="${p.url}" target="_blank" rel="noopener">Visit live project ↗</a></p>` : ''}</article>
<aside class="related"><h2>Next project</h2>${cards([[`/projects/${next.slug}/`, 'Project', next.name, next.text]])}</aside>`,
  })
}

const listing = (path, nav, title, description, h1, items) => shell({ path, nav, title, description, crumbs: [[nav, path]], body: `<h1>${h1}</h1><p class="intro">${description}</p><div class="related">${cards(items)}</div>` })

const JOURNEY = [
  ['Started with the basics', 'I began by learning how to program, one concept at a time.'],
  ['Learning by building', 'I put each new idea to work in websites and digital projects, from school sites to a 3D campus game.'],
  ['Building now', 'Skill Link, a platform to connect local businesses with skilled students and freelancers.'],
  ['Exploring next', 'Artificial intelligence, machine learning and better ways to use AI in websites.'],
]
const journey = () => shell({ path: '/journey/', title: 'My Journey as a Web Developer | Saim Dev', description: 'How Saim Ali went from learning the basics of programming to building websites, a 3D campus game and Skill Link.', crumbs: [['Journey', '/journey/']], body: `<h1>How I got here.</h1>${JOURNEY.map(([t, x]) => `<h2>${t}</h2><p>${x}</p>`).join('')}<p><a href="/projects/">See my projects</a></p>` })

const PAGES = [
  ['/journey/', journey],
  ['/blog/', () => listing('/blog/', 'Blog', 'Blog: Web Development, Python and AI | Saim Dev', 'Articles by Saim Ali on responsive website design, Python programming and artificial intelligence.', 'The Saim Dev blog', POSTS.map((p) => [`/blog/${p.slug}/`, p.category, p.title, p.description]))],
  ['/projects/', () => listing('/projects/', 'Projects', 'Web Development Projects | Saim Dev, Hasilpur', 'School websites, online stores, an AI chat interface and a 3D campus game by Saim Ali of Hasilpur.', 'Projects', PROJECTS.map((p) => [`/projects/${p.slug}/`, p.status || 'Project', p.name, p.text]))],
  ...POSTS.map((p) => [`/blog/${p.slug}/`, () => article(p)]),
  ...PROJECTS.map((p, i) => [`/projects/${p.slug}/`, () => project(p, i)]),
]

function home(html) {
  const title = 'Saim Dev | Web Developer in Hasilpur, Pakistan'
  const description = 'Meet Saim Ali, founder of Saim Dev and a web developer from Hasilpur, Pakistan. Explore modern websites, web development projects and AI-powered digital experiences.'
  const ld = { '@context': 'https://schema.org', '@graph': [
    { ...person, alternateName: 'Saim Dev', address: { '@type': 'PostalAddress', addressLocality: 'Hasilpur', addressRegion: 'Punjab', addressCountry: 'PK' }, sameAs: Object.values(LINKS), knowsAbout: ['Web development', 'Responsive website design', 'AI integration'] },
    { '@type': 'WebSite', '@id': `${base}/#website`, url: `${base}/`, name: 'Saim Dev', inLanguage: 'en', publisher: { '@id': `${base}/#saim` } },
  ] }
  const og = (k, v) => `<meta property="og:${k}" content="${v}">`
  return html.replace(/<title>[\s\S]*?<\/title>/, '').replace(/<meta (name="description"|property="og:[^"]+"|name="twitter:[^"]+")[^>]*>\n?/g, '').replace(/<link rel="(canonical|icon)"[^>]*>\n?/g, '')
    .replace('</head>', `<title>${title}</title><meta name="description" content="${description}"><meta name="robots" content="index,follow"><link rel="canonical" href="${base}/"><link rel="icon" type="image/png" href="/logo.png">
${og('type', 'website')}${og('site_name', 'Saim Dev')}${og('title', title)}${og('description', description)}${og('url', base + '/')}${og('image', base + '/share.png')}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${title}"><meta name="twitter:description" content="${description}"><meta name="twitter:image" content="${base}/share.png">
${GOOGLE_VERIFICATION ? `<meta name="google-site-verification" content="${GOOGLE_VERIFICATION}">` : ''}<script type="application/ld+json">${JSON.stringify(ld)}</script></head>`)
    // Readable content for crawlers and visitors without JavaScript.
    .replace('<div id="root"></div>', `<div id="root"></div><noscript><h1>Saim Dev: Web Developer in Hasilpur, Pakistan</h1><p>${description}</p><ul>${PAGES.map(([p]) => `<li><a href="${p}">${p.split('/').filter(Boolean).join(': ').replace(/-/g, ' ')}</a></li>`).join('')}</ul></noscript>`)
}

export default function blog() {
  return {
    name: 'blog-pages',
    transformIndexHtml: { order: 'post', handler: home },
    configureServer(server) {
      server.middlewares.use((req, res, next) => {
        const hit = PAGES.find(([p]) => req.url.split('?')[0].replace(/\/?$/, '/') === p)
        if (!hit) return next()
        res.setHeader('Content-Type', 'text/html; charset=utf-8')
        res.end(hit[1]())
      })
    },
    generateBundle() {
      const file = (fileName, source) => this.emitFile({ type: 'asset', fileName, source })
      PAGES.forEach(([p, make]) => file(`${p.slice(1)}index.html`, make()))
      PROJECTS.forEach((p) => file(`projects/${p.slug}/cover.webp`, Buffer.from(p.img, 'base64')))
      const urls = ['/', ...PAGES.map(([p]) => p)]
      file('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls.map((u) => `<url><loc>${base}${u}</loc></url>`).join('')}</urlset>`)
      file('robots.txt', `User-agent: *\nAllow: /\nSitemap: ${base}/sitemap.xml\n`)
    },
  }
}
