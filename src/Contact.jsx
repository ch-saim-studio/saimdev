import { useRef, useState } from 'react'
import { EMAIL, ADDRESS, LINKS, Icon } from './contact-data.jsx'
import './contact.css'

// Web3Forms access keys are public by design.
const ACCESS_KEY = '9d5bf4d7-e5d6-4c22-98f8-006d06a5e454'
const ENDPOINT = 'https://api.web3forms.com/submit'

export default function Contact() {
  const [state, setState] = useState('idle') // idle, sending, sent, error
  const [reason, setReason] = useState('')
  const [blocked, setBlocked] = useState(false) // the browser got no readable reply
  const formRef = useRef(null)

  const send = async (e) => {
    e.preventDefault()
    const form = e.currentTarget
    setState('sending')
    setBlocked(false)
    try {
      // FormData with only an Accept header is a "simple" request: no CORS preflight.
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { Accept: 'application/json' },
        body: new FormData(form),
        signal: AbortSignal.timeout?.(20000),
      })
      const data = await res.json().catch(() => ({}))
      // Success only when Web3Forms explicitly confirms it.
      if (!res.ok || String(data.success) !== 'true') throw new Error(data.message || `Web3Forms replied with status ${res.status}.`)
      form.reset()
      setState('sent')
    } catch (err) {
      const network = err.name === 'TypeError' || err.name === 'TimeoutError'
      setBlocked(network)
      setReason(network ? 'Your browser got no reply from Web3Forms.' : err.message)
      setState('error')
    }
  }

  // A normal page post is not subject to CORS. Web3Forms shows the result in a new tab.
  const sendDirect = () => {
    if (formRef.current.reportValidity()) formRef.current.submit()
  }

  return (
    <section id="contact" className="contact" aria-labelledby="contact-title">
      <div className="c-info">
        <p className="c-label">Contact / 05</p>
        <h2 id="contact-title">Start a<br />conversation<i>.</i></h2>
        <p className="c-lead">Have a project or an idea in mind? Send a few details and I’ll get back to you.</p>
        <dl>
          <div><dt>Email</dt><dd><a href={`mailto:${EMAIL}`}>{EMAIL}</a></dd></div>
          <div><dt>Address</dt><dd>{ADDRESS}</dd></div>
        </dl>
        <ul>
          {Object.entries(LINKS).map(([name, url]) => <li key={name}><a href={url} target="_blank" rel="noreferrer" aria-label={name}><Icon name={name} /></a></li>)}
        </ul>
      </div>

      <div className="c-side">
        <form ref={formRef} onSubmit={send} action={ENDPOINT} method="POST" target="_blank">
          <input type="hidden" name="access_key" value={ACCESS_KEY} />
          <input type="hidden" name="subject" value="New message from your portfolio" />
          <p className="c-label">Message</p>
          <h3>Tell me more.</h3>
          <div className="c-row">
            <label>Your name<input name="name" required autoComplete="name" /></label>
            <label>Your email<input name="email" type="email" required autoComplete="email" /></label>
          </div>
          <label>Project type
            <select name="project_type"><option>Website</option><option>Web app</option><option>AI integration</option><option>Something else</option></select>
          </label>
          <label>Message<textarea name="message" rows="4" required /></label>
          <input type="checkbox" name="botcheck" tabIndex="-1" autoComplete="off" className="c-trap" aria-hidden="true" />
          <button type="submit" disabled={state === 'sending'}>{state === 'sending' ? 'Sending…' : 'Send message →'}</button>
          <p className="c-status" role="status">
            {state === 'sent' && 'Thank you. Your message has been sent.'}
            {state === 'error' && <>The message didn’t send. Please email <a href={`mailto:${EMAIL}`}>{EMAIL}</a>.<br /><small>Reason: {reason}</small>{blocked && <><br /><button type="button" className="c-direct" onClick={sendDirect}>Send through Web3Forms’ page instead</button></>}</>}
          </p>
        </form>
      </div>
    </section>
  )
}
