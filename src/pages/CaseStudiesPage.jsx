import { caseStudies } from '../data/siteData'
import PageHero from '../components/PageHero'
import { Section } from '../components/SectionHeader'
import CaseStudyCard from '../components/cards/CaseStudyCard'
import CTASection from '../components/CTASection'

export default function CaseStudiesPage() {
  return (
    <>
      <PageHero
        label="Case studies"
        title="Applied AI engineering projects"
        intro="Architecture and implementation work across FinOps, semantic AI, healthcare and transport. Each project is labelled as a prototype, research implementation or personal project, and no results are claimed beyond what has been published."
      />
      <Section>
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.map((cs) => (
            <CaseStudyCard key={cs.slug} study={cs} headingLevel={2} />
          ))}
        </div>
      </Section>
      <CTASection />
    </>
  )
}
