import StatusBadge, { TagList } from '../StatusBadge'
import { Link } from '../../lib/router'

export default function CaseStudyCard({ study, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`
  const to = `/case-studies/${study.slug}/`
  return (
    <article className="group relative flex h-full flex-col rounded-xl border border-border bg-surface-card p-6 transition-colors hover:border-border-strong sm:p-7">
      <div>
        <StatusBadge status={study.status} />
      </div>
      <Heading className="mt-4 text-lg font-semibold leading-snug text-text-primary">
        <Link to={to} className="after:absolute after:inset-0 after:rounded-xl focus-visible:outline-none">
          {study.title}
        </Link>
      </Heading>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">{study.description}</p>
      <div className="mt-5">
        <TagList tags={study.focus} />
      </div>
      <p className="mt-auto pt-6 text-sm font-semibold text-accent-light group-hover:text-white" aria-hidden="true">
        Read case study &rarr;
      </p>
    </article>
  )
}
