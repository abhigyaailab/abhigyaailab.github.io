import Icon, { IconTile } from '../Icon'
import StatusBadge from '../StatusBadge'
import { ArrowLink } from '../Button'

export default function SolutionCard({ solution, detailed = true, headingLevel = 3 }) {
  const { id, title, summary, icon, statuses, details, note, links } = solution
  const Heading = `h${headingLevel}`
  return (
    <article
      id={detailed ? id : undefined}
      className="flex h-full flex-col rounded-xl border border-border bg-surface-card p-6 sm:p-7"
    >
      <div className="flex items-start justify-between gap-4">
        <IconTile name={icon} />
        <div className="flex flex-wrap justify-end gap-1.5">
          {statuses.map((s) => (
            <StatusBadge key={s} status={s} />
          ))}
        </div>
      </div>
      <Heading className="mt-5 text-lg font-semibold text-text-primary">{title}</Heading>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">{summary}</p>

      {detailed && (
        <>
          <ul className="mt-5 space-y-2.5">
            {details.map((d) => (
              <li key={d} className="flex gap-2.5 text-sm leading-relaxed text-text-secondary">
                <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-accent-light" />
                <span>{d}</span>
              </li>
            ))}
          </ul>
          {note && <p className="mt-5 text-sm leading-relaxed text-text-muted">{note}</p>}
        </>
      )}

      <div className="mt-auto flex flex-col gap-2 pt-6">
        {detailed ? (
          links.map((l) => (
            <ArrowLink key={l.label} to={l.to} href={l.href}>
              {l.label}
            </ArrowLink>
          ))
        ) : (
          <ArrowLink to={`/ai-solutions/#${id}`}>
            Learn more<span className="sr-only">: {title}</span>
          </ArrowLink>
        )}
      </div>
    </article>
  )
}
