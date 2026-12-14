import { useState, type FormEvent } from 'react'
import { Meta, PageTitle, Social } from '@/components/Notebook'
import { Icon } from '@/components/Ink'
import { contact, profile } from '@/lib/portfolio'
export default function Contact() {
  const [status, setStatus] = useState(''),
    [sending, setSending] = useState(false)
  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault()
    if (sending) return
    const form = e.currentTarget
    setSending(true)
    setStatus('')
    try {
      const r = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      })
      const data = await r.json()
      setStatus(
        data.message ||
          'The message could not be sent. Please use the email link.',
      )
      if (r.ok) form.reset()
    } catch {
      setStatus('The message could not be sent. Please use the email link.')
    } finally {
      setSending(false)
    }
  }
  return (
    <>
      <Meta title="Contact" />
      <PageTitle
        title="Get in touch"
        desc="Have an ERP workflow, backend integration or data project in mind?"
      />
      <div className="contact-grid">
        <aside className="contact-info">
          <Icon name="mail" size={61} className="envelope" />
          <h2>Write to me</h2>
          <Social labels />
          <p className="location">
            <Icon name="pin" size={18} />
            {profile.location}
          </p>
        </aside>
        <form className="note letter" onSubmit={submit}>
          <h2>A note for Shidin</h2>
          <div className="form-pair">
            <label>
              Name
              <input name="name" autoComplete="name" required maxLength={100} />
            </label>
            <label>
              Email
              <input
                name="email"
                type="email"
                autoComplete="email"
                required
                maxLength={254}
              />
            </label>
          </div>
          <label>
            Subject
            <input name="subject" required maxLength={150} />
          </label>
          <label>
            Message
            <textarea name="message" rows={5} required maxLength={4000} />
          </label>
          <div hidden>
            <label>
              Website
              <input name="website" autoComplete="off" tabIndex={-1} />
            </label>
          </div>
          <button className="button solid" disabled={sending}>
            {sending ? 'Sending…' : 'Send Message'}{' '}
            <Icon name="plane" size={18} />
          </button>
          <p className="form-status" role="status">
            {status}
          </p>
          {status.includes('email link') && contact.email && (
            <a className="ink-link" href={'mailto:' + contact.email}>
              Email Shidin directly <Icon name="arrow" size={16} />
            </a>
          )}
        </form>
      </div>
    </>
  )
}
