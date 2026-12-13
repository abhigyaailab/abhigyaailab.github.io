/** Section heading. `as` lets a page choose h1 for its main heading. */
export default function SectionHeader({ label, title, subtitle, align = 'center', as: Heading = 'h2', id }) {
  const alignment = align === 'center' ? 'mx-auto text-center' : 'text-left'
  return (
    <div className={`mb-12 max-w-3xl ${alignment}`}>
      {label && (
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-highlight">{label}</p>
      )}
      <Heading id={id} className="text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
        {title}
      </Heading>
      {subtitle && <p className="mt-4 text-base leading-relaxed text-text-secondary sm:text-lg">{subtitle}</p>}
    </div>
  )
}

/** Standard section wrapper with consistent spacing. */
export function Section({ id, children, tone = 'base', className = '', labelledBy }) {
  const bg = tone === 'elevated' ? 'bg-surface-elevated' : ''
  return (
    <section id={id} aria-labelledby={labelledBy} className={`py-20 sm:py-24 ${bg} ${className}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">{children}</div>
    </section>
  )
}
