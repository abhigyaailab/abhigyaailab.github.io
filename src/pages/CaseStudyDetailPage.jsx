import { caseStudies, solutionStatusLabels } from '../data/siteData'
import { Link } from '../lib/router'
import StatusBadge, { TagList } from '../components/StatusBadge'
import CTASection from '../components/CTASection'
import Icon from '../components/Icon'
import { ArrowLink } from '../components/Button'

function Block({ n, title, children }) {
  return (
    <section className="border-t border-border py-8 first:border-t-0 first:pt-0" aria-labelledby={`s-${n}`}>
      <h2 id={`s-${n}`} className="flex items-baseline gap-3 text-xl font-semibold text-text-primary">
        <span className="text-sm font-semibold text-text-muted">{String(n).padStart(2, '0')}</span>
        {title}
      </h2>
      <div className="mt-4 text-base leading-relaxed text-text-secondary">{children}</div>
    </section>
  )
}

function List({ items }) {
  return (
    <ul className="space-y-2.5">
      {items.map((i) => (
        <li key={i} className="flex gap-2.5">
          <Icon name="check" className="mt-1 h-4 w-4 shrink-0 text-accent-light" />
          <span>{i}</span>
        </li>
      ))}
    </ul>
  )
}

export default function CaseStudyDetailPage({ slug }) {
  const study = caseStudies.find((c) => c.slug === slug)
  if (!study) return null
  const others = caseStudies.filter((c) => c.slug !== slug).slice(0, 3)

  return (
    <>
      <article>
        <header className="relative overflow-hidden border-b border-border pt-32 pb-14 sm:pt-36">
          <div className="bg-blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
            <nav aria-label="Breadcrumb" className="text-sm text-text-muted">
              <ol className="flex flex-wrap items-center gap-2">
                <li>
                  <Link to="/case-studies/" className="hover:text-text-primary">
                    Case studies
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page" className="text-text-secondary">
                  {study.title}
                </li>
              </ol>
            </nav>
            <div className="mt-6">
              <StatusBadge status={study.status} />
            </div>
            <h1 className="mt-4 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">{study.title}</h1>
            <p className="mt-5 text-lg leading-relaxed text-text-secondary">{study.description}</p>
            <div className="mt-6">
              <TagList tags={study.focus} />
            </div>
          </div>
        </header>

        <div className="mx-auto max-w-4xl px-4 py-14 sm:px-6 lg:px-8">
          <p className="mb-10 rounded-lg border border-border bg-surface-elevated px-4 py-3 text-sm text-text-secondary">
            <strong className="font-semibold text-text-primary">Project type:</strong>{' '}
            {solutionStatusLabels[study.status]}. This page describes the architecture and approach; it does not claim
            customer deployments or business results.
          </p>

          <Block n={1} title="Problem statement">
            <p>{study.problem}</p>
          </Block>
          <Block n={2} title="Business or research context">
            <p>{study.context}</p>
          </Block>
          <Block n={3} title="Technical challenges">
            <List items={study.challenges} />
          </Block>
          <Block n={4} title="Proposed solution">
            <p>{study.solution}</p>
          </Block>
          <Block n={5} title="System architecture">
            <ol className="space-y-3">
              {study.architecture.map((a, i) => (
                <li key={a} className="flex gap-3">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-border-strong text-xs font-semibold text-accent-light">
                    {i + 1}
                  </span>
                  <span>{a}</span>
                </li>
              ))}
            </ol>
          </Block>
          <Block n={6} title="Technology stack">
            <TagList tags={study.stack} label="Technology stack" />
          </Block>
          <Block n={7} title="Implementation approach">
            <p>{study.implementation}</p>
          </Block>
          <Block n={8} title="Results and evaluation">
            <p>{study.results}</p>
          </Block>
          <Block n={9} title="GitHub repository or demo">
            <div className="flex flex-col gap-3">
              {study.repoUrl ? (
                <ArrowLink href={study.repoUrl}>View the repository on GitHub</ArrowLink>
              ) : (
                <p>A public repository or demo link has not been published for this project yet.</p>
              )}
              {study.links.map((l) => (
                <ArrowLink key={l.label} href={l.href} to={l.to}>
                  {l.label}
                </ArrowLink>
              ))}
            </div>
          </Block>
        </div>
      </article>

      <section className="border-t border-border bg-surface-elevated py-16" aria-labelledby="more-heading">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 id="more-heading" className="text-xl font-semibold text-text-primary">
            More case studies
          </h2>
          <ul className="mt-6 grid gap-4 md:grid-cols-3">
            {others.map((o) => (
              <li key={o.slug}>
                <Link
                  to={`/case-studies/${o.slug}/`}
                  className="block h-full rounded-xl border border-border bg-surface-card p-5 transition-colors hover:border-border-strong"
                >
                  <span className="text-base font-semibold text-text-primary">{o.title}</span>
                  <span className="mt-2 block text-sm text-text-secondary">{o.description}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CTASection
        title="Working on a similar problem?"
        text="We can review your architecture, design a solution or build a proof of concept."
      />
    </>
  )
}
