import PageHero from '../components/PageHero'
import { Section } from '../components/SectionHeader'
import Contact from '../components/Contact'

export default function ContactPage() {
  return (
    <>
      <PageHero
        label="Contact"
        title="Start a conversation"
        intro="Choose the enquiry that fits. Briefly describe what you want to build or learn, and where you are today."
      />
      <Section>
        <Contact />
      </Section>
    </>
  )
}
