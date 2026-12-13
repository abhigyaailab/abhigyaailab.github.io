import { blogPosts } from '../data/siteData'
import PageHero from '../components/PageHero'
import SectionHeader, { Section } from '../components/SectionHeader'
import BlogCard from '../components/cards/BlogCard'
import CTASection from '../components/CTASection'

export default function BlogPage() {
  const published = blogPosts.filter((p) => p.status === 'published' && p.href)
  const upcoming = blogPosts.filter((p) => !(p.status === 'published' && p.href))
  return (
    <>
      <PageHero
        label="Blog"
        title="Technical insights on enterprise AI engineering"
        intro="Notes on building reliable AI systems: agent architecture, retrieval, knowledge graphs, evaluation and the path from prototype to production."
      />
      {published.length > 0 && (
        <Section labelledBy="published-heading">
          <SectionHeader id="published-heading" align="left" label="Published" title="Latest articles" />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {published.map((p) => (
              <BlogCard key={p.title} post={p} />
            ))}
          </div>
        </Section>
      )}
      {upcoming.length > 0 && (
        <Section tone="elevated" labelledBy="upcoming-heading">
          <SectionHeader
            id="upcoming-heading"
            align="left"
            label="In preparation"
            title="Upcoming articles"
            subtitle="Planned topics. These articles have not been published yet."
          />
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {upcoming.map((p) => (
              <BlogCard key={p.title} post={p} />
            ))}
          </div>
        </Section>
      )}
      <CTASection />
    </>
  )
}
