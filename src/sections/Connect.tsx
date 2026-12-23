import { useEffect, useState, type FormEvent } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { profile } from '../data/profile'
import { Ext, SectionHead, Reveal } from '../components/ui'
import SocialLinks from '../components/SocialLinks'
type Status = 'idle' | 'sending' | 'sent' | 'mailto' | 'error'
export default function Connect() {
  const [open, setOpen] = useState(false)
  const [status, setStatus] = useState<Status>('idle')
  const [cooldown, setCooldown] = useState(false)
  useEffect(() => {
    if (!cooldown) return
    const timer = window.setTimeout(() => setCooldown(false), 12_000)
    return () => window.clearTimeout(timer)
  }, [cooldown])
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (cooldown) return
    const form = e.currentTarget, f = new FormData(form)
    if (f.get('_gotcha')) return // spam trap
    const name = String(f.get('name')), email = String(f.get('email')), message = String(f.get('message'))
    if (!profile.contactEndpoint) {
      const to = `${profile.emailLocal}@${profile.emailDomain}`
      location.href = `mailto:${to}?subject=${encodeURIComponent(name)}&body=${encodeURIComponent(`${message}\n\nSender email: ${email}`)}`
      setStatus('mailto'); return
    }
    if (!profile.contactEndpoint.startsWith('https://')) {
      setStatus('error')
      return
    }
    f.set('_subject', name)
    f.set('_replyto', email)
    setStatus('sending')
    try {
      const r = await fetch(profile.contactEndpoint, { method: 'POST', headers: { Accept: 'application/json' }, body: f })
      setStatus(r.ok ? 'sent' : 'error')
      if (r.ok) {
        form.reset()
        setCooldown(true)
      }
    } catch { setStatus('error') }
  }
  const note: Record<Status, string> = {
    idle: '', sending: 'Sending…', sent: 'Thanks — your message was sent.',
    mailto: 'Your email app should open. Nothing is sent until you press send there.', error: 'Something went wrong. Please try again in a moment.',
  }
  return (
    <section id="connect" className="wrap sec" aria-labelledby="t-connect">
      <SectionHead id="t-connect" label="Connect" title="Let’s make something matter." />
      <Reveal>
        <p className="lead">Have a question, an idea, or something worth building together? Send me a message.</p>
        <p className="cta">
          <button className="btn pri" aria-expanded={open} aria-controls="contact-form" onClick={() => setOpen(!open)}>{open ? 'Close form' : 'Send a message'}</button>
          {profile.cv && profile.cv !== '#' && <Ext className="btn" href={profile.cv}>See CV</Ext>}
        </p>
      </Reveal>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div id="contact-form" className="formwrap" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
            <form className="form" onSubmit={submit}>
              <label><span className="mono">Name</span><input name="name" type="text" required maxLength={100} autoComplete="name" autoFocus /></label>
              <label><span className="mono">Email</span><input name="email" type="email" required maxLength={254} autoComplete="email" /></label>
              <label><span className="mono">Message</span><textarea name="message" rows={6} required maxLength={3000} /></label>
              <input className="hp" name="_gotcha" tabIndex={-1} autoComplete="off" aria-hidden="true" />
              <div className="form-foot">
                <button className="btn pri" type="submit" disabled={status === 'sending' || cooldown}>Send</button>
                <p className="mono" role="status">{note[status]}</p>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
      <Reveal><SocialLinks /></Reveal>
      <footer className="mono foot">© {new Date().getFullYear()} {profile.name}. Built with curiosity and code.</footer>
    </section>
  )
}