import { additionalProgrammes, learningApproach, syllabusRepoUrl, trainingProgrammes } from '../data/siteData'
import PageHero from '../components/PageHero'
import SectionHeader, { Section } from '../components/SectionHeader'
import ProgrammeCard, { SyllabusLink } from '../components/cards/ProgrammeCard'
import CTASection from '../components/CTASection'
import Button, { ArrowLink } from '../components/Button'

export default function TrainingPage() {
  const flagship = trainingProgrammes.filter((p) => p.flagship)
  const foundational = trainingProgrammes.filter((p) => !p.flagship)

  return (
    <>
      <PageHero
        label="Professional training"
        title="Advanced AI engineering programmes for experienced IT professionals"
        intro="Practical programmes for engineers, architects and technical leaders who want to design and build production-grade AI systems — not introductory AI courses."
      >
        <Button to="/contact/?topic=professional-training">Enquire About Training</Button>
        <Button to="/contact/?topic=corporate-training" variant="secondary">
          Corporate training enquiry
        </Button>
      </PageHero>

      <Section labelledBy="flagship-heading">
        <SectionHeader
          id="flagship-heading"
          align="left"
          label="Advanced programmes"
          title="Enterprise AI engineering programmes"
          subtitle="Each programme combines architecture, implementation and evaluation, and ends with an end-to-end build."
        />
        <div className="grid gap-6 lg:grid-cols-2">
          {flagship.map((p) => (
            <ProgrammeCard key={p.id} programme={p} />
          ))}
        </div>
      </Section>

      <Section tone="elevated" labelledBy="approach-heading">
        <SectionHeader id="approach-heading" label="Learning approach" title="How the programmes are delivered" />
        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {learningApproach.map((a) => (
            <li key={a.title} className="rounded-xl border border-border bg-surface-card p-5">
              <h3 className="text-base font-semibold text-text-primary">{a.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-secondary">{a.description}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section labelledBy="foundational-heading">
        <SectionHeader
          id="foundational-heading"
          align="left"
          label="Programme 5"
          title="Foundational AI and Data Science"
          subtitle="Core machine learning, deep learning, analytics, NLP and computer vision skills."
        />
        <div className="grid gap-6 md:grid-cols-2">
          {foundational.map((p) => (
            <ProgrammeCard key={p.id} programme={p} />
          ))}
        </div>

        <div className="mt-12 rounded-xl border border-border bg-surface-elevated p-6 sm:p-8">
          <h3 className="text-base font-semibold text-text-primary">Additional programmes</h3>
          <ul className="mt-4 divide-y divide-border">
            {additionalProgrammes.map((p) => (
              <li key={p.title} className="flex flex-col gap-2 py-3 sm:flex-row sm:items-center sm:justify-between">
                <span className="text-sm text-text-secondary">{p.title}</span>
                <SyllabusLink href={p.syllabusHref} title={p.title} />
              </li>
            ))}
          </ul>
          <div className="mt-5">
            <ArrowLink href={syllabusRepoUrl}>All published syllabi on GitHub</ArrowLink>
          </div>
        </div>

        <p className="mt-8 text-sm text-text-muted">
          Duration, format, fees and schedules are shared on enquiry and depend on whether the programme is delivered
          for an individual cohort or as corporate training.
        </p>
      </Section>

      <CTASection
        title="Plan training for yourself or your team"
        text="Tell us about your experience level, goals and preferred format. Corporate programmes can be adapted to your technology stack and domain."
        primary={{ label: 'Enquire About Professional Training', to: '/contact/?topic=professional-training' }}
        secondary={{ label: 'Corporate Training', to: '/contact/?topic=corporate-training' }}
      />
    </>
  )
}
