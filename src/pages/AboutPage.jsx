import PageHero from '../components/PageHero'
import { Section } from '../components/SectionHeader'
import FounderProfile from '../components/sections/FounderProfile'
import { WhyAbhigya } from '../components/sections/HomeSections'
import CTASection from '../components/CTASection'

export default function AboutPage() {
  return (
    <>
      <PageHero
        label="About"
        title="About Abhigya AI Lab"
        intro="An enterprise AI engineering, consulting and professional training practice focused on agentic AI, enterprise retrieval and knowledge-driven AI systems."
      />
      <Section>
        <FounderProfile />
      </Section>
      <WhyAbhigya />
      <CTASection />
    </>
  )
}
