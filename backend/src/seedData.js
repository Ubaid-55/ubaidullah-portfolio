const SEED_VERSION = '2.0';

const SEED_PROFILE = {
  id: 1,
  fullName: 'Ubaidullah Ghousudeen',
  headline: 'Engineering Leader — Building Factories, Cutting Plant Costs & Automating Workflows',
  subHeadline:
    'Electrical & Electronics Engineer with 11+ years of hands-on leadership in factory construction, water recycling (ETP/ZLD), preventive maintenance, and smart purchasing — complemented by practical AI workflow automation.',
  location: 'Guduvanchery, Greater Chennai Area, Tamil Nadu, India',
  phone: '+91 97909 89126',
  email: 'ubaifocus@gmail.com',
  linkedin: 'https://www.linkedin.com/in/ubaidullah-ghousudeen-5a70b0134',
  availability:
    'Open to Plant Operations, Project & Maintenance Engineering, and Industrial Procurement leadership roles.',
  summaryParagraphs: [
    'With over 11 years on industrial plant floors across Tamil Nadu, I help manufacturing companies build new facilities from the ground up, keep heavy production machinery running reliably, and eliminate hidden waste in energy and spare-parts spending.',
    'My work bridges hands-on engineering and business execution: I draw master factory layouts in AutoCAD, coordinate civil construction and electrical/plumbing (MEP) contractors, commission new production lines and Effluent Treatment & Zero Liquid Discharge (ETP/ZLD) water-recovery plants, and guide teams through strict international ISO (9001, 14001, 45001), SA 8000, and Leather Working Group (LWG) audits.',
    'Alongside core industrial engineering, I bring practical software and AI automation skills—building tools like automated vendor invoice extractors, WhatsApp sales assistants, and Microsoft Power BI trackers—so teams spend less time on manual paperwork and more time on high-value operations.'
  ]
};

const SEED_METRICS = [
  {
    id: 1,
    value: '15%',
    label: 'Annual Spares Cost Saved',
    detail:
      'Lowered yearly spare-parts and consumables spending by consolidating vendors, negotiating directly, and tightening purchasing controls.'
  },
  {
    id: 2,
    value: '20%',
    label: 'Fuel & Power Reduction',
    detail:
      'Cut plant-wide electricity and fuel consumption through targeted equipment upgrades and utility system tuning.'
  },
  {
    id: 3,
    value: '10%',
    label: 'Lower Monthly EB Bills',
    detail:
      'Reduced Electricity Board (EB) maximum demand charges and monthly power bills via harmonic filtering and load balancing.'
  },
  {
    id: 4,
    value: '11+ Yrs',
    label: 'Plant & Project Leadership',
    detail:
      'Proven end-to-end ownership from greenfield factory blueprints and ETP/ZLD commissioning to daily maintenance and global audits.'
  }
];

const SEED_VALUE_PILLARS = [
  {
    id: 1,
    step: '01',
    title: 'Build From Blueprint to Handover',
    plainSummary: 'Turn empty land or expansion plans into safe, compliant, production-ready factories.',
    points: [
      'Design space-efficient factory master layouts in AutoCAD',
      'Manage civil contractors, electrical, plumbing & utility (MEP) teams',
      'Supervise machinery unloading, installation, testing & commissioning',
      'Build Effluent Treatment (ETP) & Zero Liquid Discharge (ZLD) water plants'
    ]
  },
  {
    id: 2,
    step: '02',
    title: 'Run Lean, Reliable Operations',
    plainSummary: 'Prevent costly machine breakdowns while cutting utility bills and spare-parts waste.',
    points: [
      'Schedule preventive & breakdown maintenance to maximize uptime',
      'Handle end-to-end purchasing (sourcing, negotiation & payment tracking)',
      'Cut energy waste via power quality & harmonic filtering upgrades',
      'Deliver safety systems (CCTV & fire alarms) in-house without contractor markups'
    ]
  },
  {
    id: 3,
    step: '03',
    title: 'Pass Audits & Automate Paperwork',
    plainSummary: 'Keep plants globally certified and use modern AI tools to remove manual bottlenecks.',
    points: [
      'Serve as Lead Internal Auditor for ISO 9001, 14001, 45001, SA 8000 & LWG',
      'Track plant & purchasing KPIs cleanly in Microsoft Power BI',
      'Build AI invoice extraction workflows to speed up vendor bill checks',
      'Deploy WhatsApp sales & operations agents using n8n and RAG'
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
      'Led construction and engineering setup for a brand-new leather manufacturing facility—spanning AutoCAD layout planning, civil and utility execution, environmental water-recycling plants, machinery commissioning, maintenance leadership, and international audit readiness.',
    highlights: [
      'Designed master facility layouts in AutoCAD for a new greenfield tannery, ensuring smooth material flow and maximum floor efficiency.',
      'Scheduled and supervised Civil and Mechanical/Electrical/Plumbing (MEP) contractors across multiple parallel construction streams.',
      'Directed safe unloading, installation, and final commissioning of new production machinery from delivery to full operation.',
      'Planned and delivered Effluent Treatment Plant (ETP) and Zero Liquid Discharge (ZLD) systems from early concept through commissioning.',
      'Assigned daily maintenance team duties, managed preventive maintenance schedules, and handled end-to-end machinery and spares purchasing.',
      'Served as core team member and Lead Internal Auditor for ISO 9001, 14001, 45001, SA 8000, and Leather Working Group (LWG) compliance.'
    ],
    sortOrder: 1
  },
  {
    role: 'Software Engineer Intern',
    company: 'Progton Software Pvt Ltd',
    location: 'Bengaluru, Karnataka, India',
    period: 'October 2022 – April 2023',
    duration: '7 mos',
    category: 'Software & Data Automation',
    summary:
      'Completed hands-on software engineering training to bridge physical plant operations with Python automation, structured web applications, and clean data workflows.',
    highlights: [
      'Completed intensive foundational training in Python and Ruby programming.',
      'Built automated web data extraction scripts using Python scraping techniques.',
      'Developed full-stack web applications using Ruby on Rails, HTML, and CSS with GitHub version control.'
    ],
    sortOrder: 2
  },
  {
    role: 'Senior Maintenance & Procurement Engineer',
    company: 'A. V. Thomas Leather / Alina Pvt Ltd',
    location: 'Chennai, Tamil Nadu, India',
    period: 'January 2022 – September 2022',
    duration: '9 mos',
    category: 'Cost Reduction & Energy Efficiency',
    summary:
      'Focused on plant reliability, lowering spare-parts purchasing spend, cutting monthly electricity bills, and executing facility safety upgrades with internal teams.',
    highlights: [
      'Coordinated maintenance across core production machinery and utility equipment to keep lines running smoothly.',
      'Streamlined purchasing of electrical, mechanical, and civil materials—reducing annual spares and consumables cost by 15%.',
      'Implemented utility upgrades and load optimization that cut fuel and electricity consumption by 20% and lowered monthly EB power bills by 10%.',
      'Delivered plant-wide CCTV surveillance, fire alarm, and electrical harmonic filtering projects completely in-house.'
    ],
    sortOrder: 3
  },
  {
    role: 'Maintenance & Procurement Engineer',
    company: 'VAS Noorullah & Co',
    location: 'Tamil Nadu, India',
    period: 'May 2013 – April 2020',
    duration: '7 yrs',
    category: 'Plant Operations & Reliability',
    summary:
      'Built a seven-year operational foundation managing preventive maintenance, breakdown recovery, and technical spare-parts sourcing across continuous manufacturing operations.',
    highlights: [
      'Planned and executed preventive, periodic, and emergency breakdown maintenance across leather-processing machines and utilities.',
      'Managed vendor evaluation, price negotiation, and procurement for electrical, mechanical, and civil maintenance needs.',
      'Identified and delivered practical equipment upgrades that improved reliability and cut recurring repair costs.'
    ],
    sortOrder: 4
  }
];

const SEED_PROJECTS = [
  {
    title: 'Greenfield Tannery Master Layout & Commissioning',
    category: 'Industrial Engineering',
    impact: 'Delivered complete factory from empty blueprint to production handover',
    challenge:
      'Building a new manufacturing plant requires coordinating civil works, heavy utilities, and specialized machinery on tight timelines without layout bottlenecks.',
    summary:
      'Created AutoCAD master layouts to optimize production flow, managed multi-contractor Civil and MEP schedules, and directed machinery unloading, erection, and commissioning.',
    outcome:
      'Handed over a safe, workflow-optimized facility ready for full-scale manufacturing and international certification audits.',
    tags: ['AutoCAD', 'Civil & MEP', 'Contractor Management', 'Commissioning'],
    featured: 1,
    sortOrder: 1
  },
  {
    title: 'ETP & Zero Liquid Discharge (ZLD) Water Recovery Plant',
    category: 'Industrial Engineering',
    impact: 'Full environmental compliance & water recycling readiness',
    challenge:
      'Leather processing requires strict wastewater treatment and near-zero liquid discharge to meet environmental laws and global buyer standards.',
    summary:
      'Planned, engineered, and commissioned a new Effluent Treatment Plant (ETP) and Zero Liquid Discharge (ZLD) system from initial concept through operational testing.',
    outcome:
      'Achieved compliant wastewater treatment and water recovery supporting ISO 14001 and Leather Working Group (LWG) audits.',
    tags: ['ETP / ZLD', 'ISO 14001', 'LWG Compliance', 'Process Utilities'],
    featured: 1,
    sortOrder: 2
  },
  {
    title: 'Plant Energy Optimization & Power Harmonic Filtering',
    category: 'Industrial Engineering',
    impact: '20% fuel & power cut + 10% lower monthly electricity bills',
    challenge:
      'Heavy industrial motors and drives create electrical harmonics and high peak power demand, driving up monthly Electricity Board (EB) charges and energy waste.',
    summary:
      'Audited plant loads, executed in-house harmonic mitigation and power factor improvements, and upgraded inefficient utility subsystems.',
    outcome:
      'Cut fuel and electricity consumption by 20% and reduced monthly EB demand and electricity bills by 10%.',
    tags: ['Electrical Power', 'Harmonic Mitigation', 'Energy Savings', 'EB Demand Control'],
    featured: 1,
    sortOrder: 3
  },
  {
    title: 'In-House Fire Alarm & Plant Surveillance Rollout',
    category: 'Industrial Engineering',
    impact: 'Zero external EPC markup while strengthening ISO 45001 safety',
    challenge:
      'Outsourcing facility-wide fire detection and CCTV installations to external turnkey contractors adds significant capital expense and delays.',
    summary:
      'Designed, sourced components for, and supervised installation of facility-wide fire alarm networks and industrial surveillance cameras using internal teams.',
    outcome:
      'Completed safety and security coverage in-house at lower cost while directly supporting ISO 45001 workplace safety audits.',
    tags: ['Fire Safety', 'Surveillance', 'ISO 45001', 'In-House Delivery'],
    featured: 0,
    sortOrder: 4
  },
  {
    title: 'AI-Powered Vendor Invoice Extraction System',
    category: 'AI & Automation',
    impact: 'Eliminates manual data entry in purchasing & accounts verification',
    challenge:
      'Procurement and maintenance teams receive dozens of varied vendor invoices, making manual line-item entry and price checking slow and error-prone.',
    summary:
      'Built an automated document workflow combining Generative AI, structured prompt engineering, and n8n orchestration to read invoices and extract structured line items.',
    outcome:
      'Accelerates Procure-to-Pay verification and reduces human transcription errors across spare-parts purchasing.',
    tags: ['GenAI', 'n8n Automation', 'Prompt Engineering', 'Procure-to-Pay'],
    featured: 1,
    sortOrder: 5
  },
  {
    title: '24/7 WhatsApp Sales & Inquiry Assistant',
    category: 'AI & Automation',
    impact: 'Instant customer responses & structured lead capture',
    challenge:
      'Manual handling of repetitive product and inquiry messages on WhatsApp delays customer response times outside business hours.',
    summary:
      'Engineered an AI conversational agent using RAG (Retrieval-Augmented Generation) and n8n workflows to answer questions accurately from product context and log leads.',
    outcome:
      'Provides round-the-clock automated responses while routing qualified inquiries neatly for human follow-up.',
    tags: ['AI Agents', 'RAG', 'WhatsApp', 'n8n Workflows'],
    featured: 1,
    sortOrder: 6
  }
];

const SEED_SKILL_GROUPS = [
  {
    category: 'Factory Construction & Project Execution',
    description: 'Taking industrial projects from AutoCAD blueprints through civil work, utilities, and machine startup.',
    items: [
      'AutoCAD Master Layout Design',
      'Greenfield Factory Construction',
      'Civil & MEP Coordination',
      'Machinery Erection & Commissioning',
      'ETP & ZLD Water Plant Engineering'
    ]
  },
  {
    category: 'Plant Maintenance & Smart Purchasing',
    description: 'Keeping production equipment reliable while cutting spare-parts and utility costs.',
    items: [
      'Preventive & Breakdown Maintenance',
      'End-to-End Procure-to-Pay',
      'Vendor Sourcing & Price Negotiation',
      'Spares & Inventory Cost Control',
      'Harmonic Filtering & Energy Audits'
    ]
  },
  {
    category: 'Global Quality, Safety & Sustainability Audits',
    description: 'Preparing teams and documentation to pass rigorous international manufacturing standards.',
    items: [
      'Lead Internal Auditor',
      'ISO 9001 (Quality Management)',
      'ISO 14001 (Environmental Systems)',
      'ISO 45001 (Workplace Safety)',
      'SA 8000 & LWG Compliance'
    ]
  },
  {
    category: 'AI Automation, Analytics & Software',
    description: 'Using modern digital tools to eliminate repetitive paperwork and visualize plant KPIs.',
    items: [
      'AI Agents & Autonomous Systems',
      'GenAI, RAG & Prompt Engineering',
      'n8n Workflow Automation',
      'Microsoft Power BI Dashboards',
      'Python, Ruby on Rails, HTML & CSS'
    ]
  }
];

const SEED_CERTIFICATIONS = [
  {
    title: 'Lead Internal Auditor — ISO 9001, 14001, 45001, SA 8000 & LWG',
    issuer: 'Quality, Environment, Safety & Sustainability Standards',
    category: 'Industrial Audits',
    description: 'Audits factories for product quality, environmental care, worker safety, social accountability, and LWG compliance.'
  },
  {
    title: 'AI Agents & Autonomous Systems',
    issuer: 'Applied AI Engineering',
    category: 'AI & Automation',
    description: 'Designing goal-driven AI agents that connect tools, APIs, and business rules.'
  },
  {
    title: 'AI Fundamentals & Ecosystem Mastery',
    issuer: 'Generative AI Certification',
    category: 'AI & Automation',
    description: 'Practical grounding in modern LLM workflows, retrieval systems, and safe deployment.'
  },
  {
    title: 'Certified AI-Powered Data Analytics Specialist',
    issuer: 'Data & Business Intelligence',
    category: 'Data & Analytics',
    description: 'Turning raw operational and purchasing records into clear executive dashboards.'
  },
  {
    title: 'Career Readiness Using AI',
    issuer: 'Applied AI Productivity',
    category: 'AI & Automation',
    description: 'Applying generative AI for structured documentation, reporting, and daily operational efficiency.'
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
