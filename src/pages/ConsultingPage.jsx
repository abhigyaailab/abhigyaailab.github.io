import { consultingIntro } from '../data/siteData'
import PageHero from '../components/PageHero'
import { ConsultingServices, EngagementModels, WhyAbhigya } from '../components/sections/HomeSections'
import CTASection from '../components/CTASection'
import Button from '../components/Button'

export default function ConsultingPage() {
  return (
    <>
      <PageHero label="Consulting" title="Enterprise AI consulting and implementation" intro={consultingIntro}>
        <Button to="/contact/?topic=consulting">Discuss Your AI Project</Button>
        <Button href="#engagement-models" variant="secondary">
          Engagement models
        </Button>
      </PageHero>
      <ConsultingServices tone="base" showHeader={false} />
      <EngagementModels tone="elevated" />
      <WhyAbhigya tone="base" />
      <CTASection secondary={{ label: 'View case studies', to: '/case-studies/' }} />
    </>
  )
}
