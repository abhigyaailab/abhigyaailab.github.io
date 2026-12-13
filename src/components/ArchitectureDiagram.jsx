/**
 * Hero visual: a simplified reference architecture for an event-driven,
 * knowledge-grounded agentic AI system. Inline SVG — no image download.
 */
const C = {
  line: '#33456b',
  flow: '#7cb0ff',
  box: '#131d33',
  boxStrong: '#17233f',
  border: '#33456b',
  accent: '#3b82f6',
  text: '#f1f5f9',
  sub: '#8d9bb3',
  hi: '#f59e42',
}

function Box({ x, y, w, h, title, sub, strong, accent }) {
  return (
    <g>
      <rect
        x={x}
        y={y}
        width={w}
        height={h}
        rx="8"
        fill={strong ? C.boxStrong : C.box}
        stroke={accent ?? C.border}
        strokeWidth={accent ? 1.5 : 1}
      />
      <text x={x + w / 2} y={y + (sub ? h / 2 - 3 : h / 2 + 4)} textAnchor="middle" fill={C.text} fontSize="12" fontWeight="600">
        {title}
      </text>
      {sub && (
        <text x={x + w / 2} y={y + h / 2 + 13} textAnchor="middle" fill={C.sub} fontSize="10">
          {sub}
        </text>
      )}
    </g>
  )
}

function Arrow({ d, flow }) {
  return (
    <path
      d={d}
      fill="none"
      stroke={flow ? C.flow : C.line}
      strokeWidth="1.5"
      markerEnd="url(#arrow)"
      className={flow ? 'diagram-flow' : undefined}
    />
  )
}

export default function ArchitectureDiagram({ className = '' }) {
  return (
    <figure className={className}>
      <svg
        viewBox="0 0 480 400"
        role="img"
        aria-labelledby="arch-title arch-desc"
        className="h-auto w-full"
      >
        <title id="arch-title">Reference architecture for an enterprise agentic AI system</title>
        <desc id="arch-desc">
          Business events and user requests enter a LangGraph orchestrator. A planner, retrieval agent and
          action agent work with an enterprise knowledge graph, a vector index and enterprise tools. A
          human approval step gates actions. Guardrails, evaluation and observability span the system.
        </desc>
        <defs>
          <marker id="arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10z" fill={C.flow} />
          </marker>
        </defs>

        {/* Inputs */}
        <Box x={20} y={20} w={200} h={44} title="Business events" sub="alerts · webhooks · schedules" />
        <Box x={260} y={20} w={200} h={44} title="User requests" sub="chat · API" />

        <Arrow d="M120 64 V96 H210 V108" flow />
        <Arrow d="M360 64 V96 H270 V108" flow />

        {/* Orchestrator */}
        <Box x={110} y={110} w={260} h={48} title="Agent orchestrator" sub="LangGraph · state · memory" strong accent={C.accent} />

        <Arrow d="M151 158 V188" />
        <Arrow d="M240 158 V188" />
        <Arrow d="M329 158 V188" />

        {/* Agents */}
        <Box x={110} y={190} w={82} h={40} title="Planner" />
        <Box x={199} y={190} w={82} h={40} title="Retrieval" />
        <Box x={288} y={190} w={82} h={40} title="Action agent" />

        {/* Knowledge layer */}
        <Arrow d="M240 230 V262" />
        <Box x={110} y={264} w={125} h={44} title="Knowledge graph" sub="ontology · RDF/OWL" />
        <Box x={245} y={264} w={125} h={44} title="Vector index" sub="hybrid retrieval" />

        {/* HITL + tools */}
        <Arrow d="M370 210 H425 V262" flow />
        <Box x={385} y={264} w={80} h={44} title="Approval" sub="human" accent={C.hi} />
        <Arrow d="M425 308 V334" flow />
        <Box x={330} y={336} w={135} h={44} title="Enterprise systems" sub="APIs · databases" />

        {/* Guardrails band */}
        <rect x={15} y={110} width={70} height={270} rx="8" fill="none" stroke={C.border} strokeDasharray="4 4" />
        <text x={50} y={245} textAnchor="middle" fill={C.sub} fontSize="10" transform="rotate(-90 50 245)">
          guardrails · evaluation · observability
        </text>

        <Box x={110} y={336} w={205} h={44} title="Answer with evidence" sub="sources · reasoning trace" />
        <Arrow d="M172 308 V334" />
      </svg>
    </figure>
  )
}
