import { EMAIL, LINKS, NAV } from './config.js'

// One footer for the React pages and the static article pages.
export const footerHTML = () => {
  const ext = (n) => `<li><a href="${LINKS[n]}" target="_blank" rel="noreferrer">${n}</a></li>`
  return `<div class="ft-cols">
  <div class="ft-brand"><span class="ft-mark"><img src="/logo.png" alt="" width="40" height="40" loading="lazy"></span><strong>SAIM DEV</strong>
    <p>Building thoughtful digital experiences through code and creativity.</p><small>Hasilpur, Pakistan</small></div>
  <nav aria-label="Footer"><h2>Navigation</h2><ul class="two">${NAV.map(([n, h]) => `<li><a href="${h}">${n}</a></li>`).join('')}</ul></nav>
  <div><h2>Connect</h2><ul>${ext('GitHub')}${ext('LinkedIn')}<li><a href="mailto:${EMAIL}">Email</a></li></ul></div>
</div>
<div class="ft-bar"><span>© 2026 Saim Dev. All rights reserved.</span><span>Designed &amp; Developed by Saim Ali.</span><a class="ft-top" href="#top">Back to Top <i>↑</i></a></div>`
}
