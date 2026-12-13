/**
 * Abhigya AI Lab — site content.
 *
 * All page copy lives here so it can be edited without touching components.
 * This file must stay plain JavaScript (no JSX, no asset imports): the
 * post-build script (scripts/postbuild.mjs) imports it in Node to generate
 * per-page metadata and the sitemap.
 *
 * OWNER ACTION markers flag values the website owner still needs to supply
 * or confirm. Search for "OWNER ACTION" to find them all.
 */

export const site = {
  name: 'Abhigya AI Lab',
  url: 'https://abhigyaailab.github.io',
  tagline: 'Enterprise AI Engineering | Consulting | Professional Training',
  description:
    'Abhigya AI Lab designs and builds production-grade Agentic AI, Enterprise RAG and Knowledge Graph systems, and delivers advanced AI engineering programmes for experienced technology professionals.',
  ogImage: '/og-image.jpg',
}

/* ------------------------------------------------------------------ */
/* Contact (verified — taken from the existing website)                */
/* ------------------------------------------------------------------ */

export const contactInfo = {
  email: 'abhigyaailab@gmail.com',
  phone: '+91-9036467807',
  linkedin: 'https://www.linkedin.com/in/shuchismitasahu/',
  linkedinLabel: 'Shuchismita Sahu',
  github: 'https://github.com/abhigyaailab',
  // OWNER ACTION: add a YouTube channel URL here to show it in the contact
  // section and footer. Left empty because none is configured today.
  youtube: '',
}

/** Enquiry types used by the contact page, CTAs and the mailto form. */
export const enquiryTypes = [
  {
    id: 'consulting',
    title: 'Discuss an AI Consulting Project',
    description:
      'Architecture assessment, solution design, proof of concept or end-to-end implementation of an AI system.',
    subject: 'AI Consulting Project Enquiry',
    icon: 'architecture',
  },
  {
    id: 'corporate-training',
    title: 'Enquire About Corporate Training',
    description:
      'Programmes for engineering teams, adapted to your technology stack, domain and delivery needs.',
    subject: 'Corporate Training Enquiry',
    icon: 'team',
  },
  {
    id: 'professional-training',
    title: 'Enquire About Professional Training',
    description:
      'Advanced, hands-on AI engineering programmes for experienced IT professionals.',
    subject: 'Professional Training Enquiry',
    icon: 'training',
  },
]

export function mailtoFor(enquiryId, extraSubject = '') {
  const type = enquiryTypes.find((t) => t.id === enquiryId)
  const subject = [type?.subject ?? 'Enquiry', extraSubject].filter(Boolean).join(' — ')
  return `mailto:${contactInfo.email}?subject=${encodeURIComponent(subject)}`
}

/* ------------------------------------------------------------------ */
/* Navigation                                                          */
/* ------------------------------------------------------------------ */

export const navItems = [
  { label: 'Home', to: '/' },
  {
    label: 'AI Solutions',
    to: '/ai-solutions/',
    children: [
      { label: 'FinOps AI Solutions', to: '/ai-solutions/#finops-ai' },
      { label: 'Enterprise Knowledge Assistant', to: '/ai-solutions/#enterprise-knowledge-assistant' },
      { label: 'Agentic AI Solutions', to: '/ai-solutions/#agentic-ai' },
      { label: 'Semantic & Ontology Solutions', to: '/ai-solutions/#semantic-ontology' },
    ],
  },
  {
    label: 'Consulting',
    to: '/consulting/',
    children: [
      { label: 'Enterprise AI System Design', to: '/consulting/#enterprise-ai-system-design' },
      { label: 'Agentic AI & LangGraph Architecture', to: '/consulting/#agentic-ai-langgraph' },
      { label: 'Event-Driven and Action-Oriented AI Agents', to: '/consulting/#event-driven-agents' },
      { label: 'Enterprise RAG Architecture', to: '/consulting/#enterprise-rag' },
      { label: 'Knowledge Graph Engineering', to: '/consulting/#knowledge-graph-engineering' },
      { label: 'AI Product Development', to: '/consulting/#ai-product-development' },
      { label: 'FinOps AI Solutions', to: '/consulting/#finops-ai' },
    ],
  },
  {
    label: 'Training',
    to: '/training/',
    children: [
      { label: 'Building Production-Grade Agentic AI Systems', to: '/training/#agentic-ai-systems' },
      { label: 'Enterprise RAG System Engineering', to: '/training/#enterprise-rag-engineering' },
      { label: 'Knowledge Graph Engineering', to: '/training/#knowledge-graph-engineering' },
      { label: 'Enterprise AI System Design', to: '/training/#enterprise-ai-system-design' },
      { label: 'Machine Learning & Deep Learning', to: '/training/#machine-learning-deep-learning' },
      { label: 'Data Analytics, NLP & Computer Vision', to: '/training/#data-analytics-nlp-cv' },
      { label: 'Training enquiries', to: '/contact/?topic=professional-training' },
    ],
  },
  { label: 'Case Studies', to: '/case-studies/' },
  { label: 'Blog', to: '/blog/' },
  { label: 'About', to: '/about/' },
  { label: 'Contact', to: '/contact/' },
]

/* ------------------------------------------------------------------ */
/* Home — core expertise                                               */
/* ------------------------------------------------------------------ */

export const coreExpertise = [
  {
    title: 'Agentic AI Engineering',
    description:
      'Multi-agent systems with LangGraph: planning, tool use, state, memory and human oversight designed for reliability.',
    icon: 'agent',
    to: '/consulting/#agentic-ai-langgraph',
  },
  {
    title: 'Enterprise RAG Architecture',
    description:
      'Retrieval pipelines built for enterprise content: ingestion, hybrid retrieval, reranking and measurable evaluation.',
    icon: 'rag',
    to: '/consulting/#enterprise-rag',
  },
  {
    title: 'Knowledge Graph Engineering',
    description:
      'Ontologies, RDF/OWL, SHACL and Neo4j to give AI systems structured, governed and explainable knowledge.',
    icon: 'graph',
    to: '/consulting/#knowledge-graph-engineering',
  },
  {
    title: 'Enterprise AI System Design',
    description:
      'End-to-end architecture covering context engineering, guardrails, observability and production deployment.',
    icon: 'architecture',
    to: '/consulting/#enterprise-ai-system-design',
  },
  {
    title: 'Event-Driven AI Agents',
    description:
      'Agents that react to business events, call external systems and execute workflows with approval gates.',
    icon: 'event',
    to: '/consulting/#event-driven-agents',
  },
  {
    title: 'FinOps AI Solutions',
    description:
      'Cloud billing intelligence, Text-to-SQL analytics and anomaly detection for cloud financial management.',
    icon: 'finops',
    to: '/consulting/#finops-ai',
  },
]

/* ------------------------------------------------------------------ */
/* Consulting                                                          */
/* ------------------------------------------------------------------ */

export const consultingIntro =
  'From AI architecture to production-ready implementation, we help organizations engineer intelligent and scalable AI systems.'

export const consultingServices = [
  {
    id: 'enterprise-ai-system-design',
    title: 'Enterprise AI System Design',
    summary: 'Architecture for AI systems that have to work reliably in production, not only in a demo.',
    icon: 'architecture',
    featured: true,
    points: [
      'End-to-end AI architecture.',
      'Agentic AI system architecture.',
      'LangGraph-based multi-agent architecture.',
      'Enterprise RAG architecture.',
      'Context engineering and memory management.',
      'AI evaluation, observability and guardrails.',
      'Scalable production deployment architecture.',
    ],
  },
  {
    id: 'agentic-ai-langgraph',
    title: 'Agentic AI & LangGraph Architecture',
    summary: 'Design and review of multi-agent systems built on LangGraph.',
    icon: 'agent',
    featured: false,
    points: [
      'Agent topology selection: supervisor, planner-executor, reactive and hierarchical patterns.',
      'LangGraph state design, checkpoints and persistence.',
      'Tool calling and Model Context Protocol (MCP) integration.',
      'Short- and long-term memory strategy.',
      'Human-in-the-loop interrupts and approval flows.',
      'Agent evaluation, tracing and failure analysis.',
    ],
  },
  {
    id: 'event-driven-agents',
    title: 'Event-Driven and Action-Oriented AI Agents',
    summary: 'Agents that respond to real business events and take governed actions.',
    icon: 'event',
    featured: true,
    points: [
      'Event-triggered agent workflows.',
      'Event-driven multi-agent orchestration.',
      'Action-oriented autonomous agents.',
      'Tool calling and external system integration.',
      'Workflow automation and business process execution.',
      'Human-in-the-loop approval mechanisms.',
      'Reliable execution, monitoring and failure handling.',
    ],
  },
  {
    id: 'enterprise-rag',
    title: 'Enterprise RAG Architecture',
    summary: 'Retrieval-augmented generation designed around enterprise content and accuracy requirements.',
    icon: 'rag',
    featured: false,
    points: [
      'Document ingestion, parsing and chunking strategy.',
      'Embedding model and vector database selection.',
      'Hybrid retrieval, metadata filtering and reranking.',
      'Graph RAG with knowledge graph context.',
      'Context engineering and prompt assembly.',
      'Retrieval and answer-quality evaluation.',
    ],
  },
  {
    id: 'knowledge-graph-engineering',
    title: 'Knowledge Graph Engineering',
    summary: 'Structured, governed knowledge that AI systems can reason over and explain.',
    icon: 'graph',
    featured: true,
    points: [
      'Enterprise Knowledge Graph architecture.',
      'Ontology engineering.',
      'RDF, RDFS, OWL and SHACL.',
      'Graph databases and Neo4j.',
      'Graph RAG and hybrid retrieval.',
      'Semantic reasoning and neuro-symbolic AI.',
    ],
  },
  {
    id: 'ai-product-development',
    title: 'AI Product Development',
    summary: 'From prototype to working AI application, with evaluation built in from the start.',
    icon: 'product',
    featured: true,
    points: [
      'End-to-end GenAI application development.',
      'Agentic AI application development.',
      'Enterprise RAG implementation.',
      'Knowledge Graph integration.',
      'LLMOps and AI evaluation.',
      'AI product prototyping and implementation.',
    ],
  },
  {
    id: 'finops-ai',
    title: 'FinOps AI Solutions',
    summary: 'AI-assisted analytics for cloud cost visibility and optimisation.',
    icon: 'finops',
    featured: true,
    points: [
      'Cloud billing intelligence.',
      'Cloud cost analytics.',
      'Text-to-SQL analytics.',
      'Cost anomaly detection.',
      'AI-driven cloud cost optimization.',
      'Cloud financial intelligence.',
    ],
  },
]

export const engagementModels = [
  {
    title: 'AI Architecture Assessment',
    description:
      'A structured review of your current or planned AI system: architecture, data, retrieval, agents, evaluation and operational risks.',
  },
  {
    title: 'Technical Solution Design',
    description:
      'Target architecture, component choices and an implementation roadmap for a defined business problem.',
  },
  {
    title: 'Proof of Concept Development',
    description:
      'A focused build that tests feasibility and the riskiest technical assumptions before larger investment.',
  },
  {
    title: 'End-to-End AI Implementation',
    description:
      'Design, build, evaluation and deployment of a production-oriented AI system together with your team.',
  },
  {
    title: 'Technical Mentoring and Architecture Reviews',
    description:
      'Ongoing guidance for engineering teams: design reviews, code reviews and decision support.',
  },
]

/* ------------------------------------------------------------------ */
/* AI Solutions                                                        */
/* ------------------------------------------------------------------ */

/**
 * Status labels — keep these honest. Allowed values:
 *  'available'  — commercially available product
 *  'prototype'  — working prototype / reference implementation
 *  'research'   — research implementation
 *  'consulting' — delivered as a custom consulting solution
 */
export const solutionStatusLabels = {
  available: 'Available product',
  prototype: 'Prototype',
  research: 'Research implementation',
  consulting: 'Custom consulting solution',
  personal: 'Personal project',
}

// OWNER ACTION: confirm the status of each solution. None are labelled as
// commercially available products because no evidence of that exists in the
// repository.
export const aiSolutions = [
  {
    id: 'finops-ai',
    title: 'FinOps AI Solutions',
    summary:
      'Intelligent cloud billing analytics, cost intelligence, anomaly detection and optimization.',
    icon: 'finops',
    statuses: ['prototype', 'consulting'],
    details: [
      'Natural-language questions over cloud billing data using Text-to-SQL with validation.',
      'Knowledge graph and ontology layer that maps business terms to billing schemas.',
      'Cost anomaly detection and optimisation insights.',
    ],
    note: 'Based on the Cloud Billing Analyst prototype. Adapted to each organisation’s billing data and cloud estate as a consulting engagement.',
    links: [
      { label: 'Read the case study', to: '/case-studies/cloud-billing-analyst-finops-ai/' },
      {
        label: 'FinOps platform whitepaper (DOCX)',
        href: 'https://github.com/abhigyaailab/case-studies/blob/main/Aviga_AI_Lab_FinOps_Agentic_Platform_Whitepaper.docx',
      },
    ],
  },
  {
    id: 'enterprise-knowledge-assistant',
    title: 'Enterprise Knowledge Assistant',
    summary:
      'Knowledge Graph and RAG-powered enterprise information retrieval and knowledge discovery.',
    icon: 'search',
    statuses: ['consulting'],
    details: [
      'Unifies fragmented enterprise knowledge through semantic models and graph relationships.',
      'Hybrid retrieval that combines vector search with knowledge graph traversal.',
      'Answers grounded in traceable sources for explainability.',
    ],
    note: 'Designed and built for each organisation’s content and knowledge sources.',
    links: [
      {
        label: 'Ontology-driven agentic AI whitepaper (DOCX)',
        href: 'https://github.com/abhigyaailab/case-studies/blob/main/Abhigya_AI_Lab_Ontology_Driven_Agentic_AI_Whitepaper.docx',
      },
    ],
  },
  {
    id: 'agentic-ai',
    title: 'Agentic AI Solutions',
    summary:
      'Intelligent multi-agent systems, event-triggered workflows and action-oriented automation.',
    icon: 'agent',
    statuses: ['research', 'consulting'],
    details: [
      'Reactive, planner-executor and supervisor agent patterns built with LangGraph.',
      'Event-triggered workflows with tool calling and external system integration.',
      'Human-in-the-loop approval gates for consequential actions.',
    ],
    note: 'Open-source reference implementations are available on GitHub; production systems are delivered as consulting engagements.',
    links: [
      { label: 'Public transport agent case study', to: '/case-studies/public-transport-optimization-agent/' },
      { label: 'Chronic disease agent case study', to: '/case-studies/ai-chronic-disease-management/' },
    ],
  },
  {
    id: 'semantic-ontology',
    title: 'Semantic & Ontology Solutions',
    summary:
      'Enterprise ontology engineering, semantic mapping, knowledge representation and validation.',
    icon: 'graph',
    statuses: ['prototype', 'consulting'],
    details: [
      'Ontology design in RDF, RDFS and OWL.',
      'Semantic mapping with rule-based processing, optional AI suggestions and human review.',
      'SHACL validation to keep knowledge consistent and trustworthy.',
    ],
    note: 'Includes the VocaBridge semantic mapping prototype.',
    links: [{ label: 'VocaBridge case study', to: '/case-studies/vocabridge-semantic-mapping/' }],
  },
]

/* ------------------------------------------------------------------ */
/* Training                                                            */
/* ------------------------------------------------------------------ */

/** Org-level repository holding the published syllabi. */
export const syllabusRepoUrl = 'https://github.com/abhigyaailab/Paid-Courses'

/**
 * syllabusHref: the programme's own syllabus document on GitHub.
 * When null, the card shows "Syllabus on request" instead of a broken link.
 */
export const trainingProgrammes = [
  {
    id: 'agentic-ai-systems',
    number: 1,
    title: 'Building Production-Grade Agentic AI Systems',
    summary:
      'Learn to architect, develop and deploy production-ready multi-agent AI systems using LangGraph.',
    icon: 'agent',
    flagship: true,
    syllabusHref: 'https://github.com/abhigyaailab/Paid-Courses/blob/main/AI%20Agents/readme.md',
    topics: [
      'Agentic AI fundamentals and architecture.',
      'LangGraph architecture.',
      'Multi-agent orchestration.',
      'Supervisor and worker patterns.',
      'Tool calling and MCP.',
      'Event-driven and action-oriented agents.',
      'State management and memory.',
      'Human-in-the-loop workflows.',
      'Agent evaluation and observability.',
      'Guardrails and production deployment.',
      'End-to-end capstone implementation.',
    ],
  },
  {
    id: 'enterprise-rag-engineering',
    number: 2,
    title: 'Enterprise RAG System Engineering',
    summary:
      'Master enterprise-grade retrieval augmented generation architectures and implementation.',
    icon: 'rag',
    flagship: true,
    syllabusHref: 'https://github.com/abhigyaailab/Paid-Courses/blob/main/RAG/readme.md',
    topics: [
      'Enterprise document ingestion and processing.',
      'Chunking and embedding strategies.',
      'Vector databases.',
      'Hybrid retrieval.',
      'Reranking and retrieval evaluation.',
      'Graph RAG.',
      'Context engineering.',
      'Production-grade RAG deployment.',
    ],
  },
  {
    id: 'knowledge-graph-engineering',
    number: 3,
    title: 'Knowledge Graph Engineering',
    summary:
      'Learn Knowledge Graph modelling, RDF, OWL, SHACL, ontology engineering and semantic AI.',
    icon: 'graph',
    flagship: true,
    // OWNER ACTION: no Knowledge Graph syllabus exists in
    // github.com/abhigyaailab/Paid-Courses yet. Add its URL here.
    syllabusHref: null,
    topics: [
      'Knowledge Graph fundamentals.',
      'Graph data modelling.',
      'Neo4j.',
      'RDF and OWL.',
      'Enterprise Ontology Engineering.',
      'SHACL validation.',
      'Semantic reasoning.',
      'Knowledge Graph-powered AI applications.',
    ],
  },
  {
    id: 'enterprise-ai-system-design',
    number: 4,
    title: 'Enterprise AI System Design',
    summary:
      'Understand end-to-end enterprise AI architecture, system design and production deployment.',
    icon: 'architecture',
    flagship: true,
    // OWNER ACTION: no Enterprise AI System Design syllabus exists in
    // github.com/abhigyaailab/Paid-Courses yet. Add its URL here.
    syllabusHref: null,
    topics: [
      'End-to-end AI architecture.',
      'Agentic AI design patterns.',
      'LangGraph architecture.',
      'RAG and Knowledge Graph integration.',
      'Microservices and API design.',
      'Security, scalability and governance.',
      'Production deployment.',
      'System design exercises.',
    ],
  },
  {
    id: 'machine-learning-deep-learning',
    number: 5,
    title: 'Machine Learning & Deep Learning',
    summary:
      'Develop practical machine learning and deep learning engineering capabilities.',
    icon: 'data',
    flagship: false,
    // Points to the existing "Data Science for Beginners" syllabus, which the
    // previous site used for its ML programme. OWNER ACTION: that syllabus does
    // not cover deep learning; replace with a dedicated ML & DL syllabus if one exists.
    syllabusHref:
      'https://github.com/abhigyaailab/Paid-Courses/blob/main/Data%20Science%20for%20Beginners/readme.md',
    topics: ['Machine Learning.', 'Deep Learning.', 'Model evaluation and deployment.'],
  },
  {
    id: 'data-analytics-nlp-cv',
    number: 5,
    title: 'Data Analytics, NLP & Computer Vision',
    summary:
      'Build applied skills in data analytics, natural language processing and computer vision.',
    icon: 'vision',
    flagship: false,
    // OWNER ACTION: no Data Analytics / NLP / Computer Vision syllabus exists
    // in github.com/abhigyaailab/Paid-Courses yet. Add its URL here.
    syllabusHref: null,
    topics: ['Data Analytics.', 'Natural Language Processing.', 'Computer Vision.'],
  },
]

/** Programmes from the previous website, retained in a compact list. */
export const additionalProgrammes = [
  {
    title: 'MLOps: Production ML and Cloud Deployment',
    syllabusHref: 'https://github.com/abhigyaailab/Paid-Courses/blob/main/MLOps/readme.md',
  },
  // OWNER ACTION: the Python syllabus files in Paid-Courses
  // ("Python for Begginers/readme.md", "Python API development/readme.md")
  // are currently empty. Add content there, then set syllabusHref to:
  // https://github.com/abhigyaailab/Paid-Courses/blob/main/Python%20for%20Begginers/readme.md
  // https://github.com/abhigyaailab/Paid-Courses/blob/main/Python%20API%20development/readme.md
  { title: 'Basic to Advanced Python', syllabusHref: null },
  { title: 'Python API Development', syllabusHref: null },
  { title: 'AI Product Management & Generative AI', syllabusHref: null },
  { title: 'SDLC for Analytics & Data Science Teams', syllabusHref: null },
]

export const learningApproach = [
  {
    title: 'Practical assignments',
    description: 'Every module ends with hands-on implementation work, not only theory.',
  },
  {
    title: 'Architecture exercises',
    description: 'Design reviews and system design exercises based on realistic requirements.',
  },
  {
    title: 'Real-world case studies',
    description: 'Patterns and trade-offs drawn from enterprise AI engineering work.',
  },
  {
    title: 'Mentoring',
    description: 'Guidance from an experienced AI engineering practitioner throughout the programme.',
  },
  {
    title: 'Capstone projects',
    description: 'An end-to-end build that brings the programme’s concepts together.',
  },
]

/* ------------------------------------------------------------------ */
/* Case studies                                                        */
/* ------------------------------------------------------------------ */

/**
 * Each case study renders a landing card and a detail page at
 * /case-studies/<slug>/. `status` uses solutionStatusLabels.
 * repoUrl: only verified URLs. When null, the page says the link is pending.
 */
export const caseStudies = [
  {
    slug: 'cloud-billing-analyst-finops-ai',
    title: 'Cloud Billing Analyst – FinOps AI',
    status: 'prototype', // OWNER ACTION: confirm status
    description:
      'An AI-powered cloud billing analytics architecture combining data retrieval, Text-to-SQL, knowledge-driven query orchestration and intelligent cost insights.',
    focus: ['FinOps', 'LangGraph', 'Snowflake', 'Knowledge Graph', 'Text-to-SQL', 'AI-powered analytics'],
    problem:
      'Cloud billing data is large, spread across providers and organised around SKUs, resource IDs and billing accounts. Business users ask questions in terms of services, teams and workloads. Dashboards answer predefined questions; they do not answer new ones, and they rarely explain why a cost changed.',
    context:
      'FinOps practitioners, engineering leaders and finance teams need conversational, explainable access to cloud cost data without writing SQL or knowing the underlying schema.',
    challenges: [
      'Semantic gap between business terminology and billing schemas.',
      'Different schemas and naming conventions across cloud providers.',
      'LLM-generated SQL that can be syntactically or semantically wrong.',
      'Answers must be explainable and traceable to the data that produced them.',
    ],
    solution:
      'A semantics-first agentic architecture. Business intent is resolved through an ontology and knowledge graph before any SQL is generated. A pipeline of specialised agents then plans the query, retrieves schema context, generates SQL, validates it and turns the results into an explained answer.',
    architecture: [
      'Intent detection agent classifies the question (analytical, optimisation, anomaly).',
      'Semantic resolution maps business terms to schema entities via the ontology and knowledge graph.',
      'Planner agent decomposes complex questions into sub-tasks.',
      'Metadata retrieval and hybrid RAG combine vector search, graph traversal and schema metadata.',
      'Text-to-SQL agent generates schema-aware SQL; a validation agent checks and corrects it before execution.',
      'Insight agent produces a narrative answer with an evidence trail.',
    ],
    stack: ['LangGraph', 'LangChain', 'Snowflake', 'PostgreSQL / PGVector', 'Neo4j', 'RDF / OWL', 'LLM APIs'],
    implementation:
      'The system is built as a LangGraph state graph with narrowly scoped agents, so each agent can be tested and replaced independently. The domain ontology is aligned with the FinOps FOCUS specification to abstract over provider-specific billing schemas.',
    results:
      'Quantitative evaluation results have not yet been published for this project. The architecture and design are documented in the FinOps platform whitepaper.',
    links: [
      {
        label: 'FinOps platform whitepaper (DOCX)',
        href: 'https://github.com/abhigyaailab/case-studies/blob/main/Aviga_AI_Lab_FinOps_Agentic_Platform_Whitepaper.docx',
      },
    ],
    repoUrl: null, // OWNER ACTION: add the code repository or demo URL if it is public
  },
  {
    slug: 'vocabridge-semantic-mapping',
    title: 'VocaBridge – Semantic Mapping Trust Layer',
    status: 'prototype', // OWNER ACTION: confirm status
    description:
      'A semantic mapping system combining rule-based processing and optional AI-assisted suggestions, human review, RDF generation and SHACL validation.',
    focus: ['Ontology Engineering', 'RDF', 'SHACL', 'Semantic Mapping', 'Knowledge Representation'],
    problem:
      'Mapping source vocabularies and data fields to a shared ontology is slow when done by hand and unreliable when fully automated. Incorrect mappings silently corrupt downstream knowledge graphs and AI applications.',
    context:
      'Organisations integrating data into a knowledge graph need mappings they can trust, with clear provenance for every decision.',
    challenges: [
      'Balancing automation with accuracy.',
      'Making AI suggestions reviewable rather than authoritative.',
      'Guaranteeing that generated RDF conforms to the target ontology.',
    ],
    solution:
      'A trust layer for semantic mapping: deterministic rule-based mapping first, optional AI-assisted suggestions for the remainder, mandatory human review, then RDF generation and SHACL validation before data is accepted.',
    architecture: [
      'Rule-based mapping engine for deterministic, repeatable matches.',
      'Optional AI-assisted suggestion step for unmatched terms.',
      'Human review step where every suggestion is accepted, edited or rejected.',
      'RDF generation from approved mappings.',
      'SHACL validation of generated RDF against ontology constraints.',
    ],
    stack: ['RDF', 'RDFS / OWL', 'SHACL', 'Python', 'LLM-assisted suggestions (optional)'],
    implementation:
      'The pipeline treats AI output as a suggestion that must pass human review and formal validation. Rules handle the common, well-understood cases so that reviewers focus on the ambiguous ones.',
    results:
      'Quantitative evaluation results have not yet been published for this project.',
    links: [],
    repoUrl: null, // OWNER ACTION: add the repository URL if it should be public
  },
  {
    slug: 'healthcare-knowledge-driven-agentic-ai',
    title: 'Healthcare Knowledge-Driven Agentic AI',
    status: 'research',
    description:
      'A knowledge-driven healthcare AI research implementation focusing on structured knowledge representation, ontology validation, evidence-aware reasoning and governed knowledge evolution.',
    focus: ['Healthcare Ontology', 'Knowledge Graph', 'Agentic AI', 'Semantic Reasoning', 'Knowledge Governance'],
    problem:
      'Healthcare AI must reason over complex, evolving medical knowledge. LLM-only approaches lack structured grounding, making it hard to validate reasoning or control how knowledge changes over time.',
    context:
      'A research implementation exploring how ontologies and knowledge graphs can make agentic AI in healthcare more explainable and governable.',
    challenges: [
      'Representing medical knowledge in a structured, validated form.',
      'Grounding agent reasoning in evidence rather than model recall.',
      'Allowing knowledge to evolve without losing consistency or traceability.',
    ],
    solution:
      'Agents operate over a healthcare ontology and knowledge graph. Knowledge is validated against the ontology, reasoning steps reference supporting evidence, and changes to the knowledge base pass through governed update steps.',
    architecture: [
      'Healthcare ontology defining entities, relationships and constraints.',
      'Knowledge graph populated and validated against the ontology.',
      'Agentic reasoning layer that queries the graph for evidence.',
      'Governance workflow for proposing, reviewing and applying knowledge changes.',
    ],
    stack: ['Ontology (RDF / OWL)', 'Knowledge Graph', 'Agentic AI frameworks', 'Semantic reasoning'],
    implementation:
      'Developed as a research implementation. It is not a clinical product and is not intended for diagnostic use.',
    results:
      'Research findings and evaluation details have not yet been published.',
    links: [],
    repoUrl: null, // OWNER ACTION: add the repository URL if it should be public
  },
  {
    slug: 'public-transport-optimization-agent',
    title: 'Public Transport Optimization AI Agent',
    status: 'personal', // open-source reference implementation; OWNER ACTION: confirm label
    description: 'An AI-driven transportation planning and optimization system.',
    focus: ['Agentic AI', 'Optimization', 'Data Engineering', 'System Architecture'],
    problem:
      'Transit networks run on schedules designed for average conditions. Road closures, events, breakdowns and congestion constantly push the network outside those conditions, and dispatchers cannot track every route and vehicle at once.',
    context:
      'Most of the time no intervention is needed; when it is, the response must be fast and targeted. A small catalogue of operational responses covers most situations.',
    challenges: [
      'Avoiding unnecessary replanning and LLM calls while the network runs normally.',
      'Detecting threshold breaches across routes and vehicles continuously.',
      'Choosing a targeted response from a catalogue rather than reasoning from scratch.',
    ],
    solution:
      'A reactive agent built with LangGraph that monitors the network, detects threshold breaches and generates route-specific optimisation actions with rationale. It acts only when operating parameters are exceeded.',
    architecture: [
      'Monitoring step that evaluates routes and vehicles against operating thresholds.',
      'Trigger detection sorted by severity.',
      'Response selection from a catalogue of pre-defined operational actions.',
      'Output: network status, triggers, route-specific actions and a fleet summary.',
    ],
    stack: ['Python', 'LangGraph', 'LangChain', 'OpenAI GPT-4o (optional)', 'Simulated transit data'],
    implementation:
      'Runs end-to-end in a demo mode with simulated data and no external dependencies, and switches to live LLM reasoning when an API key is configured. The repository documents the agent graph, workflow and a production deployment guide.',
    results:
      'The repository includes sample output from simulated scenarios. It has not been evaluated against a live transit network.',
    links: [],
    repoUrl: 'https://github.com/Suchi-BITS/PublicTransportOptimisationAIAgent',
  },
  {
    slug: 'ai-chronic-disease-management',
    title: 'AI Chronic Disease Management System',
    status: 'research',
    description:
      'An end-to-end healthcare AI research implementation combining data processing, predictive modelling and agentic AI workflows.',
    focus: ['Machine Learning', 'GenAI', 'Agentic AI', 'Healthcare Analytics'],
    problem:
      'Patients with chronic conditions generate continuous monitoring data between clinic visits — vitals, glucose, blood pressure, medication logs, symptoms and labs. Care teams cannot review all of it manually.',
    context:
      'Urgency depends on combinations of signals across domains, clinical interventions require human oversight, and context accumulates across monitoring passes.',
    challenges: [
      'Triaging high volumes of multi-modal monitoring data.',
      'Multi-domain reasoning that single threshold rules cannot capture.',
      'Keeping clinicians in control of every intervention.',
      'Using trends across monitoring passes rather than single readings.',
    ],
    solution:
      'A planner-executor agent system with human-in-the-loop oversight and session memory. It produces a structured care plan, routes every clinical intervention through a human approval gate and updates trend memory for subsequent passes.',
    architecture: [
      'Data processing of multi-modal patient monitoring inputs.',
      'Planner agent that produces a structured care plan.',
      'Human-in-the-loop approval gate for clinical interventions.',
      'Executor that carries out approved actions.',
      'In-memory session memory tracking trends across passes.',
    ],
    stack: ['Python', 'LangGraph', 'LangChain', 'OpenAI GPT-4o (optional)', 'Simulated patient data'],
    implementation:
      'Runs end-to-end in demo mode with simulated patient profiles and no external dependencies, and switches to live LLM reasoning when an API key is configured. It is a research implementation, not a medical device or clinical product.',
    results:
      'The repository includes sample output from simulated patient scenarios. It has not been clinically validated.',
    links: [],
    repoUrl: 'https://github.com/Suchi-BITS/AIChronicDiseaseManagementAgentSystem',
  },
]

/* ------------------------------------------------------------------ */
/* Blog                                                                */
/* ------------------------------------------------------------------ */

/**
 * To publish an article: set status to 'published' and add an `href`.
 * Only add a `date` when it is the real publication date.
 */
export const blogPosts = [
  {
    title: 'The Dashboard Said Everything Was Fine',
    excerpt:
      'Why traditional monitoring dashboards fail to capture the nuanced failures of AI systems in production — and what to measure instead.',
    status: 'published',
    // Previous link pointed to github.com/abhigyaailab/blogs, which does not
    // exist. The article lives in Suchi-BITS/blogs. OWNER ACTION: confirm.
    href: 'https://github.com/Suchi-BITS/blogs/blob/main/The%20Dashboard%20Said%20Everything%20Was%20Fine',
  },
  {
    title: 'The Agent Was Working Fine. The Data Was Not.',
    excerpt:
      'How data quality issues silently undermine agentic AI systems, and practical strategies for building data-aware agents.',
    status: 'published',
    href: 'https://github.com/Suchi-BITS/blogs/blob/main/The%20Agent%20Was%20Working%20Fine.%20The%20Data%20Was%20Not.',
  },
  {
    title: 'When Your AI Agent Scores 87 Percent and Still Gets It Wrong',
    excerpt:
      'The gap between evaluation metrics and real-world behaviour — why high benchmark scores don’t guarantee production reliability.',
    status: 'published',
    href: 'https://github.com/Suchi-BITS/blogs/blob/main/AI%20Agent%20Scores%2087%20Percent%20and%20Still%20Gets%20It%20Wrong',
  },
  {
    title: 'Designing Production-Grade Agentic AI Systems with LangGraph',
    excerpt: 'State design, orchestration patterns, failure handling and deployment considerations.',
    status: 'upcoming',
  },
  {
    title: 'Enterprise RAG vs Graph RAG: Architecture and Trade-offs',
    excerpt: 'When vector retrieval is enough, when a knowledge graph helps, and how to combine them.',
    status: 'upcoming',
  },
  {
    title: 'Building Reliable Knowledge Graphs with RDF, OWL and SHACL',
    excerpt: 'Modelling, validation and governance practices for enterprise knowledge graphs.',
    status: 'upcoming',
  },
  {
    title: 'Multi-Agent Architecture: Orchestration, State and Evaluation',
    excerpt: 'Supervisor, planner-executor and event-driven patterns, and how to evaluate them.',
    status: 'upcoming',
  },
  {
    title: 'From LLM Prototype to Production-Grade AI System',
    excerpt: 'The engineering work between a working demo and a system you can operate.',
    status: 'upcoming',
  },
  {
    title: 'FinOps AI: Building Intelligent Cloud Cost Analytics',
    excerpt: 'Text-to-SQL, semantic layers and anomaly detection for cloud cost data.',
    status: 'upcoming',
  },
]

/* ------------------------------------------------------------------ */
/* About / founder                                                     */
/* ------------------------------------------------------------------ */

export const founder = {
  name: 'Shuchismita Sahu',
  role: 'Founder, Abhigya AI Lab',
  // OWNER ACTION: add an approved photograph (e.g. place it at
  // public/founder.jpg and set photo: '/founder.jpg'). No photo exists in the
  // repository, so initials are shown instead.
  photo: null,
  initials: 'SS',
  profile: [
    'With 15+ years of IT experience and an M.Tech in Data Science from BITS Pilani, the founder of Abhigya AI Lab brings experience across software engineering, AI/ML, technical product development and enterprise AI architecture.',
    'The focus is on designing practical, scalable and knowledge-driven AI systems, with specialization in Agentic AI, LangGraph, Enterprise RAG, Knowledge Graph Engineering and Ontology Engineering.',
    'Through Abhigya AI Lab, the mission is to bridge the gap between AI innovation and real-world engineering implementation while helping experienced technology professionals build advanced AI engineering capabilities.',
  ],
  credentials: [
    '15+ years of IT experience',
    'M.Tech in Data Science, BITS Pilani',
    'Electrical Engineering background',
  ],
  experience: [
    'Software engineering',
    'Machine learning',
    'Deep learning',
    'AI architecture',
    'Technical product development',
  ],
  specialisations: [
    'Agentic AI',
    'LangGraph',
    'Enterprise RAG',
    'Knowledge Graph Engineering',
    'Ontology Engineering',
    'FinOps AI',
  ],
}

export const differentiators = [
  {
    title: 'Engineering-First Approach',
    description:
      'Focus on real-world AI engineering and implementation rather than basic AI demonstrations.',
    icon: 'code',
  },
  {
    title: 'Enterprise Architecture',
    description:
      'Emphasis on scalable, maintainable, reliable and production-oriented system design.',
    icon: 'architecture',
  },
  {
    title: 'Knowledge-Driven AI',
    description:
      'Combining LLMs, Knowledge Graphs, ontologies, semantic reasoning and agentic workflows.',
    icon: 'graph',
  },
  {
    title: 'Practical Professional Training',
    description:
      'Hands-on learning, real-world assignments, system design exercises and capstone projects.',
    icon: 'training',
  },
]

/**
 * Testimonials — only add genuine testimonials with the person's permission.
 * The section stays hidden while this array is empty.
 * Shape: { quote: '', name: '', role: '', organisation: '' }
 */
export const testimonials = []
