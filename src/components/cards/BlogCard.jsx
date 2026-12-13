import StatusBadge from '../StatusBadge'
import { ArrowLink } from '../Button'

export default function BlogCard({ post, headingLevel = 3 }) {
  const Heading = `h${headingLevel}`
  const published = post.status === 'published' && post.href
  return (
    <article
      className={`flex h-full flex-col rounded-xl border p-6 sm:p-7 ${
        published ? 'border-border bg-surface-card' : 'border-dashed border-border bg-transparent'
      }`}
    >
      <div className="flex items-center gap-3">
        <StatusBadge
          status={published ? 'published' : 'upcoming'}
          label={published ? 'Published on GitHub' : 'Upcoming article'}
        />
        {post.date && (
          <time dateTime={post.date} className="text-xs text-text-muted">
            {post.date}
          </time>
        )}
      </div>
      <Heading className="mt-4 text-lg font-semibold leading-snug text-text-primary">{post.title}</Heading>
      <p className="mt-2 text-sm leading-relaxed text-text-secondary">{post.excerpt}</p>
      {published && (
        <div className="mt-auto pt-6">
          <ArrowLink href={post.href}>
            Read article<span className="sr-only">: {post.title}</span>
          </ArrowLink>
        </div>
      )}
    </article>
  )
}
