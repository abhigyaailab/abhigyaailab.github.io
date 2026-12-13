/** Reusable content sections shared by the home page and inner pages. */
import {
  coreExpertise,
  consultingIntro,
  consultingServices,
  engagementModels,
  differentiators,
  testimonials,
} from '../../data/siteData'
import SectionHeader, { Section } from '../SectionHeader'
import ServiceCard from '../cards/ServiceCard'
import { IconTile } from '../Icon'
import Button from '../Button'

export function CoreExpertise() {
  return (
    <Section id="expertise" labelledBy="expertise-heading">
      <SectionHeader
        id="expertise-heading"
        label="Core expertise"
        title="Applied AI engineering across the enterprise stack"
        subtitle="Six capability areas, each grounded in hands-on system design and implementation."
      />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {coreExpertise.map((e) => (
          <ServiceCard key={e.title} {...e} variant="compact" linkLabel="Explore" />
        ))}
      </div>
    </Section>
  )
}

/** Consulting services. `featuredOnly` shows the five headline services (home page). */
export function ConsultingServices({ featuredOnly = false, tone = 'elevated', showHeader = true }) {
  const services = featuredOnly ? consultingServices.filter((s) => s.featured) : consultingServices
  return (
    <Section id="consulting-services" tone={tone} labelledBy={showHeader ? 'consulting-heading' : undefined}>
      {showHeader && (
        <SectionHeader id="consulting-heading" label="Consulting services" title="Enterprise AI consulting" subtitle={consultingIntro} />
      )}
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {services.map((s) => (
          <ServiceCard
            key={s.id}
            id={featuredOnly ? undefined : s.id}
            title={s.title}
            summary={s.summary}
            points={s.points}
            icon={s.icon}
            to={featuredOnly ? `/consulting/#${s.id}` : undefined}
            linkLabel="Service details"
            headingLevel={showHeader ? 3 : 2}
          />
        ))}
      </div>
      {featuredOnly && (
        <div className="mt-10 text-center">
          <Button to="/consulting/" variant="secondary">
            View all consulting services
          </Button>
        </div>
      )}
    </Section>
  )
}

export function EngagementModels({ tone = 'base' }) {
  return (
    <Section id="engagement-models" tone={tone} labelledBy="engagement-heading">
      <div className="grid gap-12 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <SectionHeader
            id="engagement-heading"
            align="left"
            label="How to engage"
            title="Consulting engagement models"
            subtitle="Start with the engagement that matches where you are — from an initial assessment to a full implementation."
          />
          <Button to="/contact/?topic=consulting">Discuss Your AI Project</Button>
        </div>
        <ol className="grid gap-4 lg:col-span-8">
          {engagementModels.map((m, i) => (
            <li key={m.title} className="flex gap-5 rounded-xl border border-border bg-surface-card p-5 sm:p-6">
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-border-strong text-sm font-semibold text-accent-light">
                {String(i + 1).padStart(2, '0')}
              </span>
              <div>
                <h3 className="text-base font-semibold text-text-primary">{m.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-text-secondary">{m.description}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </Section>
  )
}

export function WhyAbhigya({ tone = 'elevated' }) {
  return (
    <Section id="why-abhigya" tone={tone} labelledBy="why-heading">
      <SectionHeader id="why-heading" label="Why Abhigya AI Lab" title="Engineering depth, not demonstrations" />
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {differentiators.map((d) => (
          <div key={d.title} className="rounded-xl border border-border bg-surface-card p-6">
            <IconTile name={d.icon} size="sm" />
            <h3 className="mt-4 text-base font-semibold text-text-primary">{d.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-text-secondary">{d.description}</p>
          </div>
        ))}
      </div>
    </Section>
  )
}

/**
 * Testimonials — renders nothing until genuine testimonials are added to
 * `testimonials` in siteData.js.
 */
export function Testimonials() {
  if (!testimonials.length) return null
  return (
    <Section id="testimonials" labelledBy="testimonials-heading">
      <SectionHeader id="testimonials-heading" label="Testimonials" title="What clients and learners say" />
      <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t) => (
          <figure key={t.name} className="flex flex-col rounded-xl border border-border bg-surface-card p-6">
            <blockquote className="flex-1 text-sm leading-relaxed text-text-secondary">“{t.quote}”</blockquote>
            <figcaption className="mt-5 text-sm">
              <span className="font-semibold text-text-primary">{t.name}</span>
              {(t.role || t.organisation) && (
                <span className="block text-text-muted">{[t.role, t.organisation].filter(Boolean).join(', ')}</span>
              )}
            </figcaption>
          </figure>
        ))}
      </div>
    </Section>
  )
}
