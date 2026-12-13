import Button from './Button'
import ArchitectureDiagram from './ArchitectureDiagram'

const focusAreas = ['Agentic AI & LangGraph', 'Enterprise RAG', 'Knowledge Graphs & Ontologies', 'FinOps AI']

export default function Hero() {
  return (
    <section className="relative overflow-hidden border-b border-border pt-28 pb-16 sm:pt-32 lg:pt-36 lg:pb-24">
      <div className="bg-blueprint pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
        <div className="lg:col-span-7">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-highlight">
            Enterprise AI Engineering &nbsp;|&nbsp; Consulting &nbsp;|&nbsp; Professional Training
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight text-text-primary sm:text-5xl lg:text-[3.25rem]">
            Engineering Intelligent AI Systems for Enterprise
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary">
            Abhigya AI Lab helps businesses design and build production-grade Agentic AI, Enterprise RAG,
            Knowledge Graph and AI-powered solutions. We also deliver advanced, hands-on AI engineering
            programmes for experienced technology professionals.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button to="/consulting/">Explore Consulting Services</Button>
            <Button to="/training/" variant="secondary">
              Explore Professional Training
            </Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-text-muted" aria-label="Focus areas">
            {focusAreas.map((f) => (
              <li key={f} className="flex items-center gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-light" aria-hidden="true" />
                {f}
              </li>
            ))}
          </ul>
        </div>
        <div className="lg:col-span-5">
          <div className="rounded-2xl border border-border bg-surface-elevated/80 p-4 sm:p-6">
            <ArchitectureDiagram />
            <p className="mt-3 text-center text-xs text-text-muted">
              Reference pattern: event-driven, knowledge-grounded agentic AI with human approval
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
