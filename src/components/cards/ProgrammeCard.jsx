import { useEffect } from 'react'
import Icon, { IconTile } from '../Icon'
import { Link } from '../../lib/router'

/** "View Syllabus →" link, or a clearly labelled fallback when no URL is configured. */
export function SyllabusLink({ href, title }) {
  useEffect(() => {
    if (!href && import.meta.env.DEV) {
      console.warn(`[siteData] Missing syllabusHref for training programme: "${title}"`)
    }
  }, [href, title])

  if (!href) {
    return (
      <Link
        to="/contact/?topic=professional-training"
        className="inline-flex items-center gap-1.5 text-sm font-semibold text-text-muted transition-colors hover:text-text-primary"
      >
        Syllabus on request <span aria-hidden="true">&rarr;</span>
        <span className="sr-only">: {title}</span>
      </Link>
    )
  }
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1.5 text-sm font-semibold text-accent-light transition-colors hover:text-white"
    >
      View Syllabus <span aria-hidden="true">&rarr;</span>
      <span className="sr-only">for {title} on GitHub (opens in a new tab)</span>
    </a>
  )
}

/**
 * Training programme card.
 *  showTopics — render the full topic list (training page) or only the summary (home page).
 */
export default function ProgrammeCard({ programme, showTopics = true, headingLevel = 3 }) {
  const { id, number, title, summary, topics, icon, syllabusHref, flagship } = programme
  const Heading = `h${headingLevel}`
  return (
    <article
      id={showTopics ? id : undefined}
      className={`flex h-full flex-col rounded-xl border bg-surface-card p-6 sm:p-7 ${
        flagship ? 'border-border-strong' : 'border-border'
      }`}
    >
      <div className="flex items-start justify-between gap-4">
        <IconTile name={icon} />
        {flagship && (
          <span className="text-xs font-semibold uppercase tracking-wider text-text-muted">
            Programme {number}
          </span>
        )}
      </div>
      <Heading className="mt-5 text-lg font-semibold leading-snug text-text-primary">{title}</Heading>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">{summary}</p>

      {showTopics && topics?.length > 0 && (
        <ul className={`mt-5 grid gap-2 ${topics.length > 6 ? 'sm:grid-cols-2' : ''}`}>
          {topics.map((t) => (
            <li key={t} className="flex gap-2 text-sm leading-relaxed text-text-secondary">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-6">
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border pt-5">
          <SyllabusLink href={syllabusHref} title={title} />
          <Link
            to="/contact/?topic=professional-training"
            className="text-sm font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            Enquire<span className="sr-only"> about {title}</span>
          </Link>
        </div>
      </div>
    </article>
  )
}
