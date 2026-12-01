import { Code2, Network, Mail, MoveUpRight, Copy, Check } from 'lucide-react'
import { useState } from 'react'
import { Reveal } from '../components/Reveal.jsx'
import { profile } from '../data/portfolio.js'

export function Contact() {
  const [status, setStatus] = useState(null)
  const [copied, setCopied] = useState(false)

  function handleSubmit(event) {
    event.preventDefault()
    const formData = new FormData(event.currentTarget)
    const name = formData.get('name')?.toString().trim() ?? ''
    const email = formData.get('email')?.toString().trim() ?? ''
    const subject = formData.get('subject')?.toString().trim() ?? ''
    const message = formData.get('message')?.toString().trim() ?? ''
    if (!name || !email || !subject || !message) { setStatus({ type: 'error', text: 'Please complete each field before continuing.' }); return }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { setStatus({ type: 'error', text: 'Please enter a valid email address.' }); return }
    setStatus({ type: 'info', text: 'Your message passed local validation, but nothing was sent. Connect an email or form service to enable delivery.' })
  }

  async function copyEmail() {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); window.setTimeout(() => setCopied(false), 1800) }
    catch { setCopied(false) }
  }

  return (
    <section className="contact-section section-pad" id="contact" aria-labelledby="contact-heading" data-scroll-signal data-signal-name="contact terminal">
      <div className="page-shell contact-layout">
        <Reveal className="contact-copy">
          <p className="section-eyebrow"><span>01</span> START A CONVERSATION</p>
          <h2 id="contact-heading">LET’S BUILD<br /><em>SOMETHING</em><br />GREAT<span className="contact-period">.</span></h2>
          <p className="contact-description">Have an interesting idea or opportunity? Let’s connect and create something meaningful.</p>
          <div className="contact-direct"><span className="contact-direct-icon"><Mail size={16} aria-hidden="true" /></span><div><small>EMAIL ADDRESS</small>{profile.email && profile.email !== 'your-email@example.com' ? <a className="placeholder-copy" href={`mailto:${profile.email}`}>{profile.email}</a> : <span className="placeholder-copy">Email address not provided</span>}</div><button className="copy-email-button" type="button" onClick={copyEmail} aria-label="Copy email address">{copied ? <Check size={15} /> : <Copy size={15} />}</button></div>
          <div className="contact-socials">
            <span className="contact-social-label">FIND ME ON</span>
            {profile.links.github ? <a href={profile.links.github} target="_blank" rel="noreferrer"><Code2 size={15} aria-hidden="true" />GitHub</a> : <span><Code2 size={15} aria-hidden="true" />GitHub link not provided</span>}
            {profile.links.linkedin ? <a href={profile.links.linkedin} target="_blank" rel="noreferrer"><Network size={15} aria-hidden="true" />LinkedIn</a> : <span><Network size={15} aria-hidden="true" />LinkedIn link not provided</span>}
          </div>
        </Reveal>
        <Reveal as="form" className="contact-form" delay={100} id="contact-form" onSubmit={handleSubmit} noValidate>
          <div className="form-heading"><span>CONTACT FORM / 01</span><i /></div>
          <label htmlFor="contact-name">01 <span>Your name</span></label><input id="contact-name" name="name" autoComplete="name" placeholder="Name" required onChange={() => setStatus(null)} />
          <label htmlFor="contact-email">02 <span>Email address</span></label><input id="contact-email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required onChange={() => setStatus(null)} />
          <label htmlFor="contact-subject">03 <span>Subject</span></label><input id="contact-subject" name="subject" placeholder="What would you like to discuss?" required onChange={() => setStatus(null)} />
          <label htmlFor="contact-message">04 <span>Your message</span></label><textarea id="contact-message" name="message" rows="3" placeholder="Tell me a little about it..." required onChange={() => setStatus(null)} />
          <button className="button button-lime form-submit" type="submit">Validate message <MoveUpRight size={16} aria-hidden="true" /></button>
          <p className={`form-status${status ? ` is-${status.type}` : ''}`} role="status" aria-live="polite">{status?.text ?? 'This form validates in your browser. Message delivery is not connected yet.'}</p>
        </Reveal>
        <span className="contact-ambient contact-ambient-one" aria-hidden="true" /><span className="contact-ambient contact-ambient-two" aria-hidden="true" />
      </div>
    </section>
  )
}
