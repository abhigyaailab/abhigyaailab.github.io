/** Header band for inner pages (h1 + intro + optional actions). */
export default function PageHero({ label, title, intro, children }) {
  return (
    <section className="relative overflow-hidden border-b border-border pt-32 pb-16 sm:pt-36 sm:pb-20">
      <div className="bg-blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          {label && (
            <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-highlight">{label}</p>
          )}
          <h1 className="text-4xl font-bold tracking-tight text-text-primary sm:text-5xl">{title}</h1>
          {intro && <p className="mt-5 text-lg leading-relaxed text-text-secondary">{intro}</p>}
          {children && <div className="mt-8 flex flex-col gap-3 sm:flex-row">{children}</div>}
        </div>
      </div>
    </section>
  )
}
