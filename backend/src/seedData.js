const SEED_PROFILE = {
  id: 1,
  fullName: 'Ubaidullah Ghousudeen',
  headline: 'Engineering Leader — Plant Operations, Maintenance, Procurement & Project Execution',
  subHeadline:
    'Electrical & Electronics Engineer (11+ Years) | Greenfield Facility Execution, ETP/ZLD & Energy Optimization | Supporting Edge in AI Agents & Workflow Automation',
  location: 'Guduvanchery, Greater Chennai Area, Tamil Nadu, India',
  phone: '+91 97909 89126',
  email: 'ubaifocus@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ubaidullah-ghousudeen-5a70b0134',
  availability:
    'Open to Project & Maintenance Engineering, Plant/Factory Operations, and Industrial Procurement leadership roles.',
  summaryParagraphs: [
    'Electrical & Electronics Engineer with 11+ years of hands-on leadership across industrial maintenance, end-to-end procurement, and greenfield factory execution in Chennai’s leather manufacturing sector.',
    'Proven track record designing AutoCAD master layouts, directing Civil & MEP workstreams, commissioning production machinery and ETP/ZLD environmental plants, and serving as Lead Internal Auditor for ISO (9001, 14001, 45001), SA 8000, and LWG certifications.',
    'Combines deep plant-floor reliability and cost discipline with modern software and AI workflow automation (Python, RAG, n8n, WhatsApp sales agents, invoice extraction, and Power BI) to streamline industrial and operational workflows.'
  ]
};

const SEED_METRICS = [
  {
    id: 1,
    value: '15%',
    label: 'Annual Spares Cost Saved',
    detail: 'Cut maintenance spares & consumables procurement spend through vendor consolidation and Procure-to-Pay discipline.'
  },
  {
    id: 2,
    value: '20%',
    label: 'Fuel & Power Reduction',
    detail: 'Lowered plant-wide fuel and electricity consumption via targeted utility upgrades and system retrofits.'
  },
  {
    id: 3,
    value: '10%',
    label: 'Lower EB Power Demand',
    detail: 'Reduced monthly electricity bills and maximum demand charges through harmonic mitigation and load balancing.'
  },
  {
    id: 4,
    value: '11+ Yrs',
    label: 'Industrial Leadership',
    detail: 'Hands-on execution across greenfield construction, ETP/ZLD compliance, plant maintenance, and procurement.'
  }
];

const SEED_EXPERIENCES = [
  {
    role: 'Team Lead – Project & Maintenance Engineer',
    company: 'A. V. Thomas Leather / Alina Pvt Ltd',
    location: 'Chennai, Tamil Nadu, India',
    period: 'May 2023 – March 2026',
    duration: '2 yrs 11 mos',
    category: 'Engineering Leadership',
    summary: 'Spearheaded greenfield tannery construction, ETP/ZLD plant development, machinery commissioning, and multi-standard audit readiness.',
    highlights: [
      'Led master layout planning in AutoCAD for greenfield tannery construction, optimizing workflow and space utilization.',
      'Scheduled and executed Civil and MEP workstreams, sourcing, negotiating with, and managing contractors across phases.',
      'Directed unloading, erection, and commissioning of new production machinery from delivery through operational handover.',
      'Planned and developed Effluent Treatment Plant (ETP) and Zero Liquid Discharge (ZLD) systems from concept to commissioning.',
      'Assigned daily maintenance team tasks, oversaw preventive and breakdown programs, and managed end-to-end machinery & spares procurement.',
      'Served as core team member and Lead Internal Auditor for ISO 9001, 14001, 45001, SA 8000, and Leather Working Group (LWG) audits.'
    ],
    sortOrder: 1
  },
  {
    role: 'Software Engineer Intern',
    company: 'Progton Software Pvt Ltd',
    location: 'Bengaluru, Karnataka, India',
    period: 'October 2022 – April 2023',
    duration: '7 mos',
    category: 'Software & Automation',
    summary: 'Transitioned operational problem-solving into software engineering, automated data extraction, and web application development.',
    highlights: [
      'Completed intensive foundational training in Python and Ruby programming.',
      'Built automated data extraction workflows using Python web scraping techniques.',
      'Developed structured web applications with Ruby on Rails, HTML, and CSS using GitHub for version control.'
    ],
    sortOrder: 2
  },
  {
    role: 'Senior Maintenance & Procurement Engineer',
    company: 'A. V. Thomas Leather / Alina Pvt Ltd',
    location: 'Chennai, Tamil Nadu, India',
    period: 'January 2022 – September 2022',
    duration: '9 mos',
    category: 'Maintenance & Procurement',
    summary: 'Drove plant reliability, Procure-to-Pay cost reductions, energy conservation, and in-house capital safety projects.',
    highlights: [
      'Coordinated maintenance of production machinery and plant utility equipment across manufacturing operations.',
      'Streamlined end-to-end procurement of electrical, mechanical, and civil spares, cutting annual spares & consumables cost by 15%.',
      'Delivered utility system upgrades and load optimization that cut fuel and electricity consumption by 20% and EB bills by 10%.',
      'Executed industrial surveillance, fire alarm, and harmonic mitigation projects completely in-house.'
    ],
    sortOrder: 3
  },
  {
    role: 'Maintenance & Procurement Engineer',
    company: 'VAS Noorullah & Co',
    location: 'Tamil Nadu, India',
    period: 'May 2013 – April 2020',
    duration: '7 yrs',
    category: 'Plant Operations',
    summary: 'Established core plant maintenance, reliability engineering, and technical procurement systems over seven years of continuous operations.',
    highlights: [
      'Managed preventive, periodic, and breakdown maintenance programs across leather-processing machinery and utility lines.',
      'Handled vendor sourcing, technical evaluation, and procurement of machinery, spares, and building maintenance materials.',
      'Identified and executed cost-effective reliability improvements that extended equipment life without disrupting production.'
    ],
    sortOrder: 4
  }
];

const SEED_PROJECTS = [
  {
    title: 'Greenfield Tannery Master Layout & Commissioning',
    category: 'Industrial Engineering',
    impact: 'End-to-end concept-to-commissioning delivery',
    summary:
      'Designed AutoCAD master facility layouts and coordinated multi-contractor Civil, MEP, and production machinery erection for a new tannery facility in Chennai.',
    tags: ['AutoCAD', 'Civil & MEP', 'Contractor Management', 'Commissioning'],
    featured: 1,
    sortOrder: 1
  },
  {
    title: 'ETP & Zero Liquid Discharge (ZLD) Plant Development',
    category: 'Industrial Engineering',
    impact: 'Full environmental & LWG compliance',
    summary:
      'Planned, engineered, and commissioned new Effluent Treatment Plant and ZLD recovery infrastructure to meet strict environmental regulations and LWG standards.',
    tags: ['ETP / ZLD', 'ISO 14001', 'LWG Compliance', 'Process Utilities'],
    featured: 1,
    sortOrder: 2
  },
  {
    title: 'Plant Energy Optimization & Harmonic Mitigation',
    category: 'Industrial Engineering',
    impact: '20% fuel/power cut & 10% lower EB bills',
    summary:
      'Executed in-house harmonic mitigation, power factor correction, and utility system upgrades to lower maximum EB demand and reduce monthly energy expenditure.',
    tags: ['Electrical Systems', 'Harmonic Mitigation', 'Energy Audit', 'Cost Reduction'],
    featured: 1,
    sortOrder: 3
  },
  {
    title: 'In-House Surveillance & Fire Alarm Infrastructure',
    category: 'Industrial Engineering',
    impact: 'Delivered in-house with zero external EPC markup',
    summary:
      'Engineered and deployed plant-wide CCTV surveillance and fire detection/alarm networks internally, strengthening facility safety and ISO 45001 readiness.',
    tags: ['Fire Safety', 'Surveillance', 'ISO 45001', 'In-House Execution'],
    featured: 0,
    sortOrder: 4
  },
  {
    title: 'Automated Invoice Extraction Pipeline',
    category: 'AI & Automation',
    impact: 'Accelerates Procure-to-Pay verification',
    summary:
      'Built an AI-assisted invoice extraction workflow using GenAI, structured prompting, and workflow automation to parse vendor bills and reduce manual data entry.',
    tags: ['GenAI', 'RAG', 'n8n', 'Procure-to-Pay'],
    featured: 1,
    sortOrder: 5
  },
  {
    title: 'WhatsApp Sales & Operations Agent',
    category: 'AI & Automation',
    impact: '24/7 automated query & lead handling',
    summary:
      'Designed an autonomous conversational agent integrated with WhatsApp and workflow orchestration to qualify inquiries, retrieve product context, and log structured records.',
    tags: ['AI Agents', 'Prompt Engineering', 'n8n', 'Automation'],
    featured: 1,
    sortOrder: 6
  }
];

const SEED_SKILL_GROUPS = [
  {
    category: 'Plant & Project Execution',
    items: [
      'AutoCAD Master Layout Design',
      'Greenfield Factory Construction',
      'Civil & MEP Coordination',
      'Machinery Erection & Commissioning',
      'ETP & ZLD Plant Engineering'
    ]
  },
  {
    category: 'Maintenance & Procurement',
    items: [
      'Preventive & Breakdown Maintenance',
      'End-to-End Procure-to-Pay',
      'Vendor Sourcing & Negotiation',
      'Spares & Inventory Cost Control',
      'Energy & Harmonic Mitigation'
    ]
  },
  {
    category: 'Quality, Safety & Audits',
    items: [
      'Lead Internal Auditor',
      'ISO 9001 (Quality)',
      'ISO 14001 (Environment)',
      'ISO 45001 (OH&S)',
      'SA 8000 & LWG Compliance'
    ]
  },
  {
    category: 'AI, Analytics & Software Edge',
    items: [
      'AI Agents & Autonomous Systems',
      'GenAI, RAG & Prompt Engineering',
      'n8n Workflow Automation',
      'Microsoft Power BI',
      'Python, Ruby on Rails, HTML & CSS'
    ]
  }
];

const SEED_CERTIFICATIONS = [
  {
    title: 'Lead Internal Auditor — ISO 9001, 14001, 45001, SA 8000 & LWG',
    issuer: 'Industrial Compliance & Quality Systems',
    category: 'Engineering & Compliance'
  },
  {
    title: 'AI Agents & Autonomous Systems',
    issuer: 'AI Engineering Certification',
    category: 'AI & Automation'
  },
  {
    title: 'AI Fundamentals & Ecosystem Mastery',
    issuer: 'Generative AI Certification',
    category: 'AI & Automation'
  },
  {
    title: 'Certified AI-Powered Data Analytics Specialist',
    issuer: 'Data & Analytics Certification',
    category: 'Data & Analytics'
  },
  {
    title: 'Career Readiness Using AI',
    issuer: 'Applied AI Productivity',
    category: 'AI & Automation'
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
  SEED_PROFILE,
  SEED_METRICS,
  SEED_EXPERIENCES,
  SEED_PROJECTS,
  SEED_SKILL_GROUPS,
  SEED_CERTIFICATIONS,
  SEED_EDUCATION
};
