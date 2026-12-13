import { aiSolutions, solutionStatusLabels } from '../data/siteData'
import PageHero from '../components/PageHero'
import { Section } from '../components/SectionHeader'
import SolutionCard from '../components/cards/SolutionCard'
import StatusBadge from '../components/StatusBadge'
import CTASection from '../components/CTASection'
import Button from '../components/Button'

const statusExplanations = {
  prototype: 'A working implementation used to prove the architecture. Not a packaged commercial product.',
  research: 'Built to investigate an approach. Not intended for production use as-is.',
  consulting: 'Designed and implemented for a specific organisation’s data, systems and requirements.',
}

export default function AISolutionsPage() {
  return (
    <>
      <PageHero
        label="AI Solutions"
        title="AI solutions for enterprise problems"
        intro="Four solution areas built on our engineering work in agentic AI, retrieval and knowledge graphs. We are explicit about maturity: none of these is presented as an off-the-shelf product."
      >
        <Button to="/contact/?topic=consulting">Discuss an AI Project</Button>
        <Button to="/case-studies/" variant="secondary">
          See case studies
        </Button>
      </PageHero>

      <Section>
        <div className="grid gap-6 md:grid-cols-2">
          {aiSolutions.map((s) => (
            <SolutionCard key={s.id} solution={s} headingLevel={2} />
          ))}
        </div>

        <aside className="mt-12 rounded-xl border border-border bg-surface-elevated p-6 sm:p-8" aria-labelledby="status-heading">
          <h2 id="status-heading" className="text-base font-semibold text-text-primary">
            What the status labels mean
          </h2>
          <dl className="mt-5 grid gap-5 md:grid-cols-3">
            {Object.entries(statusExplanations).map(([key, text]) => (
              <div key={key}>
                <dt>
                  <StatusBadge status={key} label={solutionStatusLabels[key]} />
                </dt>
                <dd className="mt-2 text-sm leading-relaxed text-text-secondary">{text}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </Section>

      <CTASection
        title="Have a problem one of these solutions could address?"
        text="We adapt these architectures to your data, systems and constraints — starting with an assessment or proof of concept."
        secondary={{ label: 'Explore Consulting', to: '/consulting/' }}
      />
    </>
  )
}
