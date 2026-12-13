import { useEffect, useState } from 'react'
import { contactInfo, enquiryTypes, mailtoFor } from '../data/siteData'
import { useLocation } from '../lib/router'
import Button from './Button'
import Icon, { IconTile } from './Icon'

const inputClass =
  'w-full rounded-lg border border-border bg-surface px-4 py-3 text-sm text-text-primary placeholder:text-text-muted transition-colors focus:border-accent-light focus:outline-none focus:ring-1 focus:ring-accent-light'

export function EnquiryOptions({ onSelect, selected }) {
  return (
    <ul className="grid gap-5 md:grid-cols-3">
      {enquiryTypes.map((t) => (
        <li key={t.id} className={`flex flex-col rounded-xl border bg-surface-card p-6 ${selected === t.id ? 'border-accent-light' : 'border-border'}`}>
          <IconTile name={t.icon} size="sm" />
          <h2 className="mt-4 text-base font-semibold text-text-primary">{t.title}</h2>
          <p className="mt-2 flex-1 text-sm leading-relaxed text-text-secondary">{t.description}</p>
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
            <a href={mailtoFor(t.id)} className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-light hover:text-white">
              Email us <span aria-hidden="true">&rarr;</span>
              <span className="sr-only">about: {t.title}</span>
            </a>
            {onSelect && (
              <button
                type="button"
                onClick={() => onSelect(t.id)}
                className="text-sm font-medium text-text-secondary hover:text-white"
              >
                Use the form<span className="sr-only"> for: {t.title}</span>
              </button>
            )}
          </div>
        </li>
      ))}
    </ul>
  )
}

/**
 * Enquiry form. There is no backend (GitHub Pages is static), so the form
 * composes an email in the visitor's mail client — the same behaviour as the
 * previous site, stated clearly next to the submit button.
 */
export function EnquiryForm({ topic, setTopic }) {
  const [form, setForm] = useState({ name: '', email: '', organisation: '', message: '' })
  const onChange = (e) => setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }))

  const onSubmit = (e) => {
    e.preventDefault()
    const type = enquiryTypes.find((t) => t.id === topic) ?? enquiryTypes[0]
    const subject = `${type.subject} from ${form.name}`
    const body = [
      `Name: ${form.name}`,
      `Email: ${form.email}`,
      form.organisation && `Organisation: ${form.organisation}`,
      `Enquiry type: ${type.title}`,
      '',
      form.message,
    ]
      .filter((l) => l !== false && l !== undefined)
      .join('\n')
    window.location.href = `mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  return (
    <form id="enquiry-form" onSubmit={onSubmit} className="rounded-xl border border-border bg-surface-card p-6 sm:p-8" aria-labelledby="form-heading">
      <h2 id="form-heading" className="text-xl font-semibold text-text-primary">
        Send an enquiry
      </h2>
      <div className="mt-6 grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2">
          <label htmlFor="topic" className="mb-1.5 block text-sm font-medium text-text-primary">
            Enquiry type
          </label>
          <select id="topic" name="topic" value={topic} onChange={(e) => setTopic(e.target.value)} className={inputClass}>
            {enquiryTypes.map((t) => (
              <option key={t.id} value={t.id}>
                {t.title}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-text-primary">
            Name
          </label>
          <input id="name" name="name" type="text" autoComplete="name" required value={form.name} onChange={onChange} className={inputClass} />
        </div>
        <div>
          <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-text-primary">
            Email
          </label>
          <input id="email" name="email" type="email" autoComplete="email" required value={form.email} onChange={onChange} className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="organisation" className="mb-1.5 block text-sm font-medium text-text-primary">
            Organisation <span className="font-normal text-text-muted">(optional)</span>
          </label>
          <input id="organisation" name="organisation" type="text" autoComplete="organization" value={form.organisation} onChange={onChange} className={inputClass} />
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="message" className="mb-1.5 block text-sm font-medium text-text-primary">
            Message
          </label>
          <textarea
            id="message"
            name="message"
            required
            rows={5}
            value={form.message}
            onChange={onChange}
            placeholder="What are you trying to build or learn, and where are you today?"
            className={`${inputClass} resize-y`}
          />
        </div>
      </div>
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center">
        <Button type="submit">Compose email</Button>
        <p className="text-xs text-text-muted">Opens your email app with the details filled in.</p>
      </div>
    </form>
  )
}

export function ContactDetails() {
  return (
    <div className="rounded-xl border border-border bg-surface-card p-6 sm:p-7">
      <h2 className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">Direct contact</h2>
      <ul className="mt-5 space-y-4">
        <li>
          <a href={`mailto:${contactInfo.email}`} className="group flex items-center gap-3 text-text-secondary hover:text-white">
            <IconTile name="mail" size="sm" />
            <span>
              <span className="block text-xs text-text-muted">Email</span>
              <span className="text-sm font-medium">{contactInfo.email}</span>
            </span>
          </a>
        </li>
        <li>
          <a href={contactInfo.linkedin} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-text-secondary hover:text-white">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-light">
              <Icon name="linkedin" className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-xs text-text-muted">LinkedIn</span>
              <span className="text-sm font-medium">{contactInfo.linkedinLabel}</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        </li>
        <li>
          <a href={contactInfo.github} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-text-secondary hover:text-white">
            <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-light">
              <Icon name="github" className="h-5 w-5" />
            </span>
            <span>
              <span className="block text-xs text-text-muted">GitHub</span>
              <span className="text-sm font-medium">github.com/abhigyaailab</span>
              <span className="sr-only"> (opens in a new tab)</span>
            </span>
          </a>
        </li>
        {contactInfo.youtube && (
          <li>
            <a href={contactInfo.youtube} target="_blank" rel="noopener noreferrer" className="group flex items-center gap-3 text-text-secondary hover:text-white">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-border bg-surface text-accent-light">
                <Icon name="youtube" className="h-5 w-5" />
              </span>
              <span>
                <span className="block text-xs text-text-muted">YouTube</span>
                <span className="text-sm font-medium">@suchismita-abhigyaailab</span>
                <span className="sr-only"> (opens in a new tab)</span>
              </span>
            </a>
          </li>
        )}
        <li>
          <a href={`tel:${contactInfo.phone.replace(/-/g, '')}`} className="group flex items-center gap-3 text-text-secondary hover:text-white">
            <IconTile name="phone" size="sm" />
            <span>
              <span className="block text-xs text-text-muted">Phone</span>
              <span className="text-sm font-medium">{contactInfo.phone}</span>
            </span>
          </a>
        </li>
      </ul>
    </div>
  )
}

/** Full contact block used on the Contact page. */
export default function Contact() {
  const { params } = useLocation()
  const initial = enquiryTypes.some((t) => t.id === params.get('topic')) ? params.get('topic') : 'consulting'
  const [topic, setTopic] = useState(initial)

  useEffect(() => setTopic(initial), [initial])

  const selectTopic = (id) => {
    setTopic(id)
    const form = document.getElementById('enquiry-form')
    form?.scrollIntoView({ block: 'start' })
    document.getElementById('name')?.focus({ preventScroll: true })
  }

  return (
    <div className="space-y-12">
      <EnquiryOptions onSelect={selectTopic} selected={topic} />
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <EnquiryForm topic={topic} setTopic={setTopic} />
        </div>
        <div className="lg:col-span-4">
          <ContactDetails />
        </div>
      </div>
    </div>
  )
}
