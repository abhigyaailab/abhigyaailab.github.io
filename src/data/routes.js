/**
 * Page metadata for every route. Used at runtime (document title / meta tags)
 * and at build time by scripts/postbuild.mjs, which writes a static
 * index.html per route with these tags so search engines and link previews
 * see the right title and description. Plain JS only.
 */
import { caseStudies, site } from './siteData.js'

const staticRoutes = [
  {
    path: '/',
    title: 'Abhigya AI Lab | Enterprise AI Engineering, Consulting & Training',
    description: site.description,
    priority: '1.0',
  },
  {
    path: '/ai-solutions/',
    title: 'AI Solutions | FinOps AI, Knowledge Assistants & Agentic AI | Abhigya AI Lab',
    description:
      'FinOps AI, Enterprise Knowledge Assistant, Agentic AI and Semantic & Ontology solutions from Abhigya AI Lab, with clear status for prototypes, research and consulting work.',
    priority: '0.8',
  },
  {
    path: '/consulting/',
    title: 'Enterprise AI Consulting | Agentic AI, RAG & Knowledge Graphs | Abhigya AI Lab',
    description:
      'Enterprise AI system design, LangGraph multi-agent architecture, event-driven AI agents, Enterprise RAG, Knowledge Graph engineering, AI product development and FinOps AI consulting.',
    priority: '0.9',
  },
  {
    path: '/training/',
    title: 'Professional AI Engineering Training | Agentic AI, RAG, Knowledge Graphs | Abhigya AI Lab',
    description:
      'Advanced, hands-on AI engineering programmes for experienced IT professionals: production-grade Agentic AI, Enterprise RAG, Knowledge Graph engineering and Enterprise AI system design.',
    priority: '0.9',
  },
  {
    path: '/case-studies/',
    title: 'Case Studies | Applied AI Engineering Projects | Abhigya AI Lab',
    description:
      'Applied AI engineering projects in FinOps AI, semantic mapping, knowledge-driven healthcare AI and agentic systems — with clear labels for prototypes and research implementations.',
    priority: '0.8',
  },
  {
    path: '/blog/',
    title: 'Blog | Technical Insights on Enterprise AI Engineering | Abhigya AI Lab',
    description:
      'Technical articles on agentic AI, Enterprise RAG, knowledge graphs, AI evaluation and production AI engineering.',
    priority: '0.6',
  },
  {
    path: '/about/',
    title: 'About the Founder | Abhigya AI Lab',
    description:
      'Abhigya AI Lab is led by an AI engineering professional with 15+ years of IT experience and an M.Tech in Data Science from BITS Pilani, specialising in Agentic AI, RAG and Knowledge Graph engineering.',
    priority: '0.7',
  },
  {
    path: '/contact/',
    title: 'Contact | Discuss an AI Project or Training | Abhigya AI Lab',
    description:
      'Contact Abhigya AI Lab to discuss an AI consulting project, corporate training or professional AI engineering training.',
    priority: '0.8',
  },
]

const caseStudyRoutes = caseStudies.map((cs) => ({
  path: `/case-studies/${cs.slug}/`,
  title: `${cs.title} | Case Study | Abhigya AI Lab`,
  description: cs.description,
  priority: '0.6',
}))

export const routes = [...staticRoutes, ...caseStudyRoutes]

export const notFoundRoute = {
  path: '/404',
  title: 'Page not found | Abhigya AI Lab',
  description: site.description,
}

/** Normalise a pathname so "/consulting" and "/consulting/" both match. */
export function normalisePath(pathname) {
  if (!pathname || pathname === '/') return '/'
  const clean = pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '')
  return `${clean}/`
}

export function findRoute(pathname) {
  const p = normalisePath(pathname)
  return routes.find((r) => r.path === p) ?? null
}
