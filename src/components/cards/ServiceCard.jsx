import { IconTile } from '../Icon'
import Icon from '../Icon'
import { ArrowLink } from '../Button'

/**
 * Consulting service card.
 *  variant="compact" — icon, title, summary, link (used for Core Expertise)
 *  variant="detailed" — adds the capability list
 */
export default function ServiceCard({ id, title, summary, description, points, icon, to, variant = 'detailed', linkLabel = 'Learn more', headingLevel = 3 }) {
  const Heading = `h${headingLevel}`
  return (
    <article
      id={id}
      className="flex h-full flex-col rounded-xl border border-border bg-surface-card p-6 transition-colors hover:border-border-strong sm:p-7"
    >
      <IconTile name={icon} />
      <Heading className="mt-5 text-lg font-semibold text-text-primary">{title}</Heading>
      {(summary || description) && (
        <p className="mt-2 text-sm leading-relaxed text-text-secondary">{summary ?? description}</p>
      )}
      {variant === 'detailed' && points?.length > 0 && (
        <ul className="mt-5 space-y-2.5">
          {points.map((p) => (
            <li key={p} className="flex gap-2.5 text-sm leading-relaxed text-text-secondary">
              <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
              <span>{p}</span>
            </li>
          ))}
        </ul>
      )}
      {to && (
        <div className="mt-auto pt-6">
          <ArrowLink to={to}>
            {linkLabel}
            <span className="sr-only">: {title}</span>
          </ArrowLink>
        </div>
      )}
    </article>
  )
}
