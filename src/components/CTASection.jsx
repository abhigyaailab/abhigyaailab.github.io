import Button from './Button'

/** Closing call-to-action band. */
export default function CTASection({
  title = 'Discuss your AI project',
  text = 'Share the problem you are solving and where you are today. We will suggest a practical next step — an assessment, a solution design or a proof of concept.',
  primary = { label: 'Discuss Your AI Project', to: '/contact/?topic=consulting' },
  secondary = { label: 'Enquire About Training', to: '/contact/?topic=professional-training' },
}) {
  return (
    <section className="py-20 sm:py-24" aria-labelledby="cta-heading">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-border-strong bg-surface-card px-6 py-12 sm:px-12 lg:flex lg:items-center lg:justify-between lg:gap-12">
          <div className="max-w-2xl">
            <h2 id="cta-heading" className="text-2xl font-bold tracking-tight text-text-primary sm:text-3xl">
              {title}
            </h2>
            <p className="mt-3 text-base leading-relaxed text-text-secondary">{text}</p>
          </div>
          <div className="mt-8 flex shrink-0 flex-col gap-3 sm:flex-row lg:mt-0">
            {primary && <Button to={primary.to}>{primary.label}</Button>}
            {secondary && (
              <Button to={secondary.to} variant="secondary">
                {secondary.label}
              </Button>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
