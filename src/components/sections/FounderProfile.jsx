import { founder, contactInfo } from '../../data/siteData'
import Icon from '../Icon'
import { ArrowLink } from '../Button'

function Portrait() {
  if (founder.photo) {
    return (
      <img
        src={founder.photo}
        alt={`Portrait of ${founder.name}`}
        width="160"
        height="160"
        loading="lazy"
        decoding="async"
        className="h-28 w-28 rounded-xl object-cover sm:h-32 sm:w-32"
      />
    )
  }
  return (
    <span
      className="flex h-28 w-28 items-center justify-center rounded-xl border border-border-strong bg-surface text-3xl font-bold text-accent-light sm:h-32 sm:w-32"
      aria-hidden="true"
    >
      {founder.initials}
    </span>
  )
}

/** Founder card. `compact` shows only the first paragraph (home page). */
export default function FounderProfile({ compact = false, headingLevel = 2 }) {
  const Heading = `h${headingLevel}`
  const paragraphs = compact ? founder.profile.slice(0, 1) : founder.profile
  return (
    <div className="grid gap-10 lg:grid-cols-12">
      <div className="lg:col-span-4">
        <div className="rounded-xl border border-border bg-surface-card p-6 sm:p-7">
          <Portrait />
          <Heading className="mt-5 text-xl font-bold text-text-primary">{founder.name}</Heading>
          <p className="mt-1 text-sm font-medium text-accent-light">{founder.role}</p>
          <ul className="mt-5 space-y-2.5 border-t border-border pt-5">
            {founder.credentials.map((c) => (
              <li key={c} className="flex gap-2.5 text-sm text-text-secondary">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                {c}
              </li>
            ))}
          </ul>
          <a
            href={contactInfo.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-accent-light hover:text-white"
          >
            <Icon name="linkedin" className="h-4 w-4" /> LinkedIn profile
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        </div>
      </div>

      <div className="lg:col-span-8">
        <p className="text-sm font-semibold uppercase tracking-[0.18em] text-text-muted">
          AI engineering professional · Consultant · Trainer
        </p>
        <div className="mt-4 space-y-4">
          {paragraphs.map((p) => (
            <p key={p.slice(0, 24)} className="text-base leading-relaxed text-text-secondary sm:text-lg">
              {p}
            </p>
          ))}
        </div>

        {!compact && (
          <div className="mt-10 grid gap-8 sm:grid-cols-2">
            <div>
              <h3 className="text-sm font-semibold text-text-primary">Experience across</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {founder.experience.map((x) => (
                  <li key={x} className="rounded-md bg-surface-card px-2.5 py-1.5 text-sm text-text-secondary ring-1 ring-border">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-text-primary">Specialisations</h3>
              <ul className="mt-3 flex flex-wrap gap-2">
                {founder.specialisations.map((x) => (
                  <li key={x} className="rounded-md bg-surface-card px-2.5 py-1.5 text-sm text-text-secondary ring-1 ring-border">
                    {x}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}

        {compact && (
          <div className="mt-6">
            <ArrowLink to="/about/">More about the founder</ArrowLink>
          </div>
        )}
      </div>
    </div>
  )
}
