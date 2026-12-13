import { aiSolutions, caseStudies, trainingProgrammes } from '../data/siteData'
import Hero from '../components/Hero'
import SectionHeader, { Section } from '../components/SectionHeader'
import { CoreExpertise, ConsultingServices, EngagementModels, WhyAbhigya, Testimonials } from '../components/sections/HomeSections'
import FounderProfile from '../components/sections/FounderProfile'
import ProgrammeCard from '../components/cards/ProgrammeCard'
import CaseStudyCard from '../components/cards/CaseStudyCard'
import SolutionCard from '../components/cards/SolutionCard'
import CTASection from '../components/CTASection'
import Button from '../components/Button'

export default function HomePage() {
  const flagship = trainingProgrammes.filter((p) => p.flagship)
  return (
    <>
      <Hero />
      <CoreExpertise />
      <ConsultingServices featuredOnly />
      <EngagementModels />

      <Section id="ai-solutions" tone="elevated" labelledBy="solutions-heading">
        <SectionHeader
          id="solutions-heading"
          label="AI Solutions"
          title="Solutions built on real engineering work"
          subtitle="Each solution is labelled for what it is today: a prototype, a research implementation or a custom consulting solution."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {aiSolutions.map((s) => (
            <SolutionCard key={s.id} solution={s} detailed={false} />
          ))}
        </div>
      </Section>

      <Section id="training" labelledBy="training-heading">
        <SectionHeader
          id="training-heading"
          label="Professional training"
          title="Advanced AI engineering programmes for experienced IT professionals"
          subtitle="Hands-on programmes with practical assignments, architecture exercises, real-world case studies, mentoring and capstone projects."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-4">
          {flagship.map((p) => (
            <ProgrammeCard key={p.id} programme={p} showTopics={false} />
          ))}
        </div>
        <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
          <Button to="/training/">Explore Professional Training</Button>
          <Button to="/contact/?topic=professional-training" variant="secondary">
            Enquire About Training
          </Button>
        </div>
      </Section>

      <WhyAbhigya />

      <Section id="case-studies" labelledBy="cases-heading">
        <SectionHeader
          id="cases-heading"
          label="Case studies"
          title="Applied AI engineering projects"
          subtitle="Prototypes and research implementations across FinOps, semantic AI, healthcare and transport."
        />
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {caseStudies.slice(0, 3).map((cs) => (
            <CaseStudyCard key={cs.slug} study={cs} />
          ))}
        </div>
        <div className="mt-10 text-center">
          <Button to="/case-studies/" variant="secondary">
            View all case studies
          </Button>
        </div>
      </Section>

      <Testimonials />

      <Section id="founder" tone="elevated" labelledBy="founder-heading">
        <SectionHeader id="founder-heading" align="left" label="About the founder" title="Led by a practising AI engineer" />
        <FounderProfile compact headingLevel={3} />
      </Section>

      <CTASection />
    </>
  )
}
