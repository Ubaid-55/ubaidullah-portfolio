const SEED_VERSION = '3.0';

const SEED_PROFILE = {
  id: 1,
  fullName: 'Ubaidullah Ghousudeen',
  headline: 'Engineering Leader — Plant Operations, Greenfield Execution, Procurement & AI Automation',
  subHeadline:
    'Electrical & Electronics Engineer (11+ Years) combining hands-on factory construction, ETP/ZLD environmental engineering, preventive maintenance, and Procure-to-Pay cost control with practical GenAI, RAG, and n8n workflow automation.',
  location: 'Guduvanchery, Greater Chennai Area, Tamil Nadu, India',
  phone: '+91 97909 89126',
  email: 'ubaifocus@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ubaidullah-ghousudeen-5a70b0134',
  availability:
    'Open to Plant Operations, Project & Maintenance Engineering, and Industrial Procurement leadership roles.',
  summaryParagraphs: [
    'I am an Electrical & Electronics Engineer with over 11 years of progressive leadership across industrial plant maintenance, capital project execution, technical procurement, and multi-standard compliance auditing—strengthened by hands-on software engineering and AI workflow automation.',
    'Over the past decade in Chennai’s manufacturing sector, I have taken greenfield factories from AutoCAD master layouts through Civil and MEP (Mechanical, Electrical & Plumbing) execution, machinery unloading, erection, and commissioning, alongside end-to-end Effluent Treatment Plant (ETP) and Zero Liquid Discharge (ZLD) development. On the operational side, I run preventive and breakdown maintenance programs, lead end-to-end Procure-to-Pay cycles, and serve as Lead Internal Auditor for ISO 9001, ISO 14001, ISO 45001, SA 8000, and Leather Working Group (LWG) audits.',
    'My engineering decisions focus on measurable bottom-line results: cutting annual maintenance spares and consumables spend by 15%, reducing plant-wide fuel and electricity consumption by 20%, lowering monthly Electricity Board (EB) demand charges by 10%, and delivering surveillance, fire alarm, and electrical harmonic mitigation projects completely in-house. Today, I pair that industrial discipline with Generative AI, RAG systems, n8n automation, Python, and Microsoft Power BI—building tools such as automated invoice extractors and WhatsApp sales agents to eliminate manual operational bottlenecks.'
  ]
};

const SEED_METRICS = [
  {
    id: 1,
    value: '15%',
    label: 'Annual Spares Cost Reduction',
    detail:
      'Lowered yearly maintenance spares and consumables spend through vendor consolidation, competitive technical evaluation, and tight Procure-to-Pay inventory governance.'
  },
  {
    id: 2,
    value: '20%',
    label: 'Fuel & Electricity Savings',
    detail:
      'Reduced plant-wide fuel and electrical energy consumption via targeted utility retrofits, load optimization, and preventive equipment servicing.'
  },
  {
    id: 3,
    value: '10%',
    label: 'Lower EB Power Demand & Bills',
    detail:
      'Reduced monthly Electricity Board (EB) maximum demand penalties and utility charges through in-house harmonic mitigation and power-factor discipline.'
  },
  {
    id: 4,
    value: '11+ Yrs',
    label: 'Industrial & Audit Leadership',
    detail:
      'End-to-end ownership spanning greenfield tannery construction, ETP/ZLD commissioning, maintenance teams, procurement, and 5 global audit standards.'
  }
];

const SEED_VALUE_PILLARS = [
  {
    id: 1,
    step: '01',
    title: 'Greenfield Projects & Environmental Engineering',
    plainSummary:
      'Taking new factories and expansion lines from AutoCAD master blueprints to commissioned, audit-ready operations.',
    points: [
      'AutoCAD master layout planning for material flow, safety clearances & space efficiency',
      'Civil and MEP (Mechanical, Electrical & Plumbing) scheduling and contractor governance',
      'Heavy production machinery unloading, rigging, erection, alignment & commissioning',
      'End-to-end ETP (Effluent Treatment) & ZLD (Zero Liquid Discharge) plant engineering'
    ]
  },
  {
    id: 2,
    step: '02',
    title: 'Plant Reliability, Energy & Cost Governance',
    plainSummary:
      'Eliminating unplanned downtime while driving disciplined reductions in spares inventory and power bills.',
    points: [
      'Preventive, periodic, and rapid-response breakdown maintenance programs',
      'End-to-end Procure-to-Pay execution across electrical, mechanical & civil spares',
      'Electrical harmonic mitigation, load balancing & utility system energy upgrades',
      'In-house execution of fire alarm and CCTV surveillance projects without EPC markups'
    ]
  },
  {
    id: 3,
    step: '03',
    title: 'Global Audit Authority & AI Workflow Edge',
    plainSummary:
      'Keeping manufacturing plants continuously compliant while deploying AI automation to streamline paperwork.',
    points: [
      'Lead Internal Auditor for ISO 9001, 14001, 45001, SA 8000 & LWG certifications',
      'Operational & spend visibility using Microsoft Power BI reporting dashboards',
      'AI-powered vendor invoice extraction workflows to accelerate Procure-to-Pay',
      'WhatsApp sales & inquiry agents built with RAG, Prompt Engineering & n8n'
    ]
  }
];

const SEED_EXPERIENCES = [
  {
    role: 'Team Lead – Project & Maintenance Engineer',
    company: 'A. V. Thomas Leather / Alina Pvt Ltd',
    location: 'Chennai, Tamil Nadu, India',
    period: 'May 2023 – March 2026',
    duration: '2 yrs 11 mos',
    category: 'Greenfield Projects & Plant Leadership',
    summary:
      'Spearheaded greenfield tannery construction, facility master planning, ETP/ZLD plant development, machinery commissioning, maintenance team execution, technical procurement, and multi-standard certification audits.',
    focusAreas: [
      'AutoCAD Master Layout',
      'Civil & MEP Execution',
      'ETP / ZLD Commissioning',
      'Machinery Erection',
      'Maintenance Team Lead',
      'ISO & LWG Audits'
    ],
    highlights: [
      'Led master layout planning and spatial design in AutoCAD for greenfield tannery construction, optimizing production workflow, utility routing, and floor utilization.',
      'Scheduled, coordinated, and supervised multi-stream Civil and MEP activities, aligning contractors to hit project milestones without rework.',
      'Sourced, negotiated contracts with, and managed civil, electrical, and mechanical contractors throughout construction and installation phases.',
      'Directed safe unloading, positioning, erection, and commissioning of new leather-production machinery from factory dispatch to live production.',
      'Planned and engineered new Effluent Treatment Plant (ETP) and Zero Liquid Discharge (ZLD) water-recovery infrastructure from concept through commissioning.',
      'Led daily maintenance team task allocation, preventive and breakdown maintenance schedules, and end-to-end vendor sourcing and procurement of machinery and spares.',
      'Served as core team member and Lead Internal Auditor for ISO 9001, ISO 14001, ISO 45001, SA 8000, and Leather Working Group (LWG) compliance audits.'
    ],
    sortOrder: 1
  },
  {
    role: 'Software Engineer Intern',
    company: 'Progton Software Pvt Ltd',
    location: 'Bengaluru, Karnataka, India',
    period: 'October 2022 – April 2023',
    duration: '7 mos',
    category: 'Software Engineering & Automation',
    summary:
      'Completed intensive software engineering training in Python, Ruby on Rails, automated web scraping, and full-stack web workflows—establishing the technical foundation behind my current AI and workflow automation work.',
    focusAreas: [
      'Python',
      'Web Scraping',
      'Ruby on Rails',
      'HTML & CSS',
      'GitHub Collaboration'
    ],
    highlights: [
      'Completed structured engineering training in Python and Ruby programming fundamentals, clean code structure, and debugging.',
      'Built automated data-extraction pipelines using Python web scraping techniques to collect and structure web data reliably.',
      'Developed full-stack web applications using the Ruby on Rails framework with clean HTML and CSS interfaces.',
      'Collaborated on codebases using Git and GitHub workflows for version control, branching, and issue tracking.'
    ],
    sortOrder: 2
  },
  {
    role: 'Senior Maintenance & Procurement Engineer',
    company: 'A. V. Thomas Leather / Alina Pvt Ltd',
    location: 'Chennai, Tamil Nadu, India',
    period: 'January 2022 – September 2022',
    duration: '9 mos',
    category: 'Maintenance, Procurement & Energy Savings',
    summary:
      'Drove plant-wide equipment reliability, Procure-to-Pay cost governance, utility energy conservation, EB demand reduction, and in-house capital safety and power-quality upgrades.',
    focusAreas: [
      '15% Spares Savings',
      '20% Energy Reduction',
      '10% Lower EB Bills',
      'Harmonic Mitigation',
      'Fire Alarm & CCTV'
    ],
    highlights: [
      'Coordinated preventive and corrective maintenance across production machinery and plant utility systems to protect operational uptime.',
      'Re-structured end-to-end procurement of electrical, mechanical, and civil materials—cutting annual maintenance spares and consumables spend by 15%.',
      'Executed utility upgrades and operational energy optimization initiatives that reduced fuel and electricity consumption by 20%.',
      'Lowered monthly Electricity Board (EB) maximum demand and power bills by 10% through load balancing and power-quality improvements.',
      'Engineered and delivered plant-wide surveillance (CCTV), fire alarm systems, and electrical harmonic mitigation projects completely in-house.'
    ],
    sortOrder: 3
  },
  {
    role: 'Maintenance & Procurement Engineer',
    company: 'VAS Noorullah & Co',
    location: 'Tamil Nadu, India',
    period: 'May 2013 – April 2020',
    duration: '7 yrs',
    category: 'Plant Operations & Reliability Foundation',
    summary:
      'Built a seven-year operational track record managing preventive and breakdown maintenance, multi-category technical purchasing, and cost-effective reliability improvements across continuous manufacturing operations.',
    focusAreas: [
      'Preventive Maintenance',
      'Breakdown Recovery',
      'Vendor Qualification',
      'Electrical & Mechanical Spares',
      'Reliability Improvements'
    ],
    highlights: [
      'Coordinated daily maintenance of heavy leather-processing machinery and supporting utility infrastructure across plant operations.',
      'Designed and executed preventive, periodic, and emergency breakdown maintenance programs to keep equipment reliable and minimize production stoppages.',
      'Managed end-to-end procurement of machinery, spares, and electrical, mechanical, and building materials from vendor identification through delivery.',
      'Identified and led cost-effective plant improvement initiatives that delivered measurable operational savings without compromising safety or output quality.'
    ],
    sortOrder: 4
  }
];

const SEED_PROJECTS = [
  {
    title: 'Greenfield Tannery Master Layout & Commissioning',
    category: 'Industrial Engineering',
    impact: 'Delivered complete greenfield facility from AutoCAD blueprint to live production',
    challenge:
      'Constructing a greenfield manufacturing plant requires aligning civil foundations, high-load MEP utilities, and heavy production machinery across multiple contractors without layout clashes or schedule delays.',
    summary:
      'Created AutoCAD master facility layouts optimizing material flow and floor space, managed multi-contractor Civil and MEP workstreams, and directed machinery unloading, erection, and commissioning.',
    outcome:
      'Delivered an integrated, workflow-optimized facility on schedule with clean utility routing and full readiness for international quality and sustainability audits.',
    deliverables: [
      'AutoCAD master layout & equipment spacing drawings',
      'Multi-contractor Civil & MEP execution schedule',
      'Heavy machinery rigging, erection & commissioning sign-off'
    ],
    tags: ['AutoCAD', 'Civil & MEP', 'Contractor Management', 'Commissioning'],
    featured: 1,
    sortOrder: 1
  },
  {
    title: 'ETP & Zero Liquid Discharge (ZLD) Water Recovery Plant',
    category: 'Industrial Engineering',
    impact: 'Full environmental compliance & closed-loop water recovery',
    challenge:
      'Tannery manufacturing generates high-strength process effluent that must meet strict environmental discharge regulations and global Leather Working Group (LWG) stewardship requirements.',
    summary:
      'Planned, engineered, and commissioned a new Effluent Treatment Plant (ETP) and Zero Liquid Discharge (ZLD) recovery system from concept through operational handover.',
    outcome:
      'Established reliable closed-loop wastewater treatment and water recovery directly supporting ISO 14001 environmental compliance and LWG certification.',
    deliverables: [
      'Concept-to-commissioning ETP & ZLD engineering coordination',
      'Utility & process piping integration across treatment stages',
      'Audit-ready operational & compliance documentation'
    ],
    tags: ['ETP / ZLD', 'ISO 14001', 'LWG Compliance', 'Process Utilities'],
    featured: 1,
    sortOrder: 2
  },
  {
    title: 'Plant Energy Optimization & Power Harmonic Mitigation',
    category: 'Industrial Engineering',
    impact: '20% fuel & electricity reduction + 10% lower monthly EB bills',
    challenge:
      'Inductive motor loads, variable drives, and legacy utility setups create electrical harmonic distortion, reactive power losses, and high Electricity Board (EB) maximum demand penalties.',
    summary:
      'Profiled plant-wide energy consumption, executed in-house electrical harmonic mitigation and power-quality corrections, and upgraded inefficient utility subsystems.',
    outcome:
      'Achieved a 20% reduction in fuel and electricity consumption alongside a 10% drop in monthly EB power demand charges and utility bills.',
    deliverables: [
      'In-house harmonic mitigation & power-factor engineering',
      'Utility system upgrades & load-balancing schedule',
      'Ongoing EB maximum demand & energy tracking'
    ],
    tags: ['Electrical Systems', 'Harmonic Mitigation', 'EB Demand Control', 'Energy Audit'],
    featured: 1,
    sortOrder: 3
  },
  {
    title: 'In-House Fire Alarm & Industrial Surveillance Rollout',
    category: 'Industrial Engineering',
    impact: 'Delivered in-house with zero external EPC markup',
    challenge:
      'Engaging external turnkey EPC vendors for facility-wide fire detection and CCTV surveillance inflates capital costs and slows down installation around active production lines.',
    summary:
      'Engineered coverage zones, sourced certified hardware directly through vendor negotiation, and led internal installation and testing of facility-wide fire alarm and surveillance networks.',
    outcome:
      'Protected plant assets and personnel with full facility coverage at significantly lower cost while supporting ISO 45001 occupational safety compliance.',
    deliverables: [
      'Fire alarm zoning & industrial CCTV layout plan',
      'Direct component procurement & vendor negotiation',
      'In-house cabling, panel integration & testing'
    ],
    tags: ['Fire Safety', 'Surveillance', 'ISO 45001', 'In-House Execution'],
    featured: 0,
    sortOrder: 4
  },
  {
    title: 'AI-Powered Vendor Invoice Extraction & Procure-to-Pay Tool',
    category: 'AI & Automation',
    impact: 'Eliminates manual invoice entry and speeds up purchasing verification',
    challenge:
      'Maintenance and procurement teams handle high volumes of multi-format vendor invoices across electrical, mechanical, and consumable spares—making manual line-item entry slow and error-prone.',
    summary:
      'Built an automated document extraction pipeline using Generative AI, structured prompt engineering, and n8n workflow orchestration to parse vendor invoices into clean structured data.',
    outcome:
      'Streamlines Procure-to-Pay verification, reduces manual bookkeeping overhead, and flags discrepancies before payment approval.',
    deliverables: [
      'Structured LLM prompt schema for vendor line items & totals',
      'n8n workflow automation for document ingestion & routing',
      'Clean structured output ready for purchasing & audit logs'
    ],
    tags: ['GenAI', 'n8n Automation', 'Prompt Engineering', 'Procure-to-Pay'],
    featured: 1,
    sortOrder: 5
  },
  {
    title: '24/7 WhatsApp Sales & Inquiry AI Agent',
    category: 'AI & Automation',
    impact: 'Instant conversational lead qualification & automated CRM logging',
    challenge:
      'Customer and buyer inquiries arriving on WhatsApp outside business hours wait for manual replies, slowing response times and risking lost leads.',
    summary:
      'Designed an autonomous WhatsApp conversational agent powered by RAG (Retrieval-Augmented Generation) and n8n workflows to retrieve accurate product details, qualify buyer intent, and log leads.',
    outcome:
      'Delivers instant, context-accurate 24/7 customer responses while capturing structured inquiry records for seamless team follow-up.',
    deliverables: [
      'RAG context retrieval pipeline for product & FAQ accuracy',
      'n8n WhatsApp webhook orchestration & lead capture flow',
      'Escalation rules for clean human sales handoff'
    ],
    tags: ['AI Agents', 'RAG', 'WhatsApp', 'n8n Workflows'],
    featured: 1,
    sortOrder: 6
  }
];

const SEED_SKILL_GROUPS = [
  {
    category: 'Greenfield Projects & Facility Engineering',
    description:
      'End-to-end execution from AutoCAD master layouts and civil/MEP coordination to heavy equipment commissioning and environmental plants.',
    items: [
      'AutoCAD Master Layout Design',
      'Greenfield Factory Construction',
      'Civil & MEP Coordination',
      'Contractor Sourcing & Site Management',
      'Machinery Unloading, Erection & Commissioning',
      'ETP & ZLD Plant Engineering'
    ]
  },
  {
    category: 'Maintenance, Energy & Procure-to-Pay',
    description:
      'Protecting plant uptime while lowering spare-parts inventory costs, fuel usage, and monthly utility power bills.',
    items: [
      'Preventive & Breakdown Maintenance',
      'End-to-End Procure-to-Pay Lifecycle',
      'Vendor Qualification & Price Negotiation',
      'Spares & Consumables Cost Control (15% Saved)',
      'Harmonic Mitigation & EB Demand Control',
      'In-House Fire Alarm & CCTV Execution'
    ]
  },
  {
    category: 'ISO, Safety & Sustainability Compliance',
    description:
      'Hands-on internal auditing and corrective action readiness across five international manufacturing standards.',
    items: [
      'Lead Internal Auditor',
      'ISO 9001 (Quality Management)',
      'ISO 14001 (Environmental Management)',
      'ISO 45001 (Occupational Health & Safety)',
      'SA 8000 (Social Accountability)',
      'LWG (Leather Working Group Stewardship)'
    ]
  },
  {
    category: 'AI Agents, Data Analytics & Software',
    description:
      'Modern digital and AI automation capabilities applied to procurement, reporting, and customer operations.',
    items: [
      'AI Agents & Autonomous Systems',
      'Generative AI, RAG & Prompt Engineering',
      'n8n Workflow Automation',
      'Microsoft Power BI Dashboards',
      'Python & Automated Web Scraping',
      'Ruby on Rails, HTML, CSS & GitHub'
    ]
  }
];

const SEED_CERTIFICATIONS = [
  {
    title: 'Lead Internal Auditor — ISO 9001, 14001, 45001, SA 8000 & LWG',
    issuer: 'International Quality, Environment, Safety & Social Accountability',
    category: 'Industrial Audits',
    description:
      'Leads multi-standard internal compliance audits covering quality systems (9001), environmental stewardship & ETP/ZLD (14001 & LWG), worker safety (45001), and ethical workplace standards (SA 8000).'
  },
  {
    title: 'AI Agents & Autonomous Systems',
    issuer: 'Applied AI Engineering',
    category: 'AI & Automation',
    description:
      'Architecting multi-step AI agents that integrate LLM reasoning with external APIs, webhooks, and workflow orchestration.'
  },
  {
    title: 'AI Fundamentals & Ecosystem Mastery',
    issuer: 'Generative AI Certification',
    category: 'AI & Automation',
    description:
      'Deep familiarity with modern LLM capabilities, Retrieval-Augmented Generation (RAG), and practical operational deployment.'
  },
  {
    title: 'Certified AI-Powered Data Analytics Specialist',
    issuer: 'Data & Business Intelligence',
    category: 'Data & Analytics',
    description:
      'Transforming maintenance, energy, and procurement datasets into actionable KPI dashboards and cost-tracking reports.'
  },
  {
    title: 'Career Readiness Using AI',
    issuer: 'Applied AI Productivity',
    category: 'AI & Automation',
    description:
      'Structured prompt engineering and AI-assisted operational documentation, reporting, and workflow acceleration.'
  }
];

const SEED_EDUCATION = [
  {
    degree: 'Bachelor of Engineering (B.E.) — Electrical and Electronics Engineering',
    institution: 'SMK Fomra Institute of Technology',
    period: '2008 – 2012',
    location: 'Chennai, Tamil Nadu, India'
  }
];

module.exports = {
  SEED_VERSION,
  SEED_PROFILE,
  SEED_METRICS,
  SEED_VALUE_PILLARS,
  SEED_EXPERIENCES,
  SEED_PROJECTS,
  SEED_SKILL_GROUPS,
  SEED_CERTIFICATIONS,
  SEED_EDUCATION
};
