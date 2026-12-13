import { solutionStatusLabels } from '../data/siteData'

const styles = {
  available: 'border-emerald-400/40 text-emerald-300',
  prototype: 'border-highlight/50 text-highlight',
  research: 'border-violet-400/40 text-violet-300',
  consulting: 'border-accent-light/40 text-accent-light',
  personal: 'border-border-strong text-text-secondary',
  upcoming: 'border-border-strong text-text-muted',
  published: 'border-emerald-400/40 text-emerald-300',
}

export default function StatusBadge({ status, label }) {
  return (
    <span
      className={`inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-medium ${styles[status] ?? styles.personal}`}
    >
      {label ?? solutionStatusLabels[status] ?? status}
    </span>
  )
}

export function TagList({ tags, label = 'Technical focus' }) {
  return (
    <ul className="flex flex-wrap gap-1.5" aria-label={label}>
      {tags.map((t) => (
        <li key={t} className="rounded-md bg-surface px-2 py-1 text-xs text-text-secondary ring-1 ring-border">
          {t}
        </li>
      ))}
    </ul>
  )
}
