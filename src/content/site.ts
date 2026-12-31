// All text shown on the site. Edit here; no component changes needed.

export const profile = {
  name: "Joshirahul Vadivel",
  firstName: "Joshirahul",
  role: "Project & Operations Professional",
  location: "Erode, Tamil Nadu, India",
  email: "joshirahulvadivel@gmail.com",
  phone: "+91 63829 54476",
  phoneHref: "tel:+916382954476",
  linkedin: "https://www.linkedin.com/in/joshirahulvadivel/",
  resume: "/joshirahul-vadivel-resume.pdf",
  portrait: "/joshirahul-vadivel-portrait.webp",
  avatar: "/joshirahul-vadivel-avatar.webp",
  headline: "Project & Operations Professional · Open to new roles",
  contactNote:
    "Open to project and operations roles, including international relocation and remote roles. Send a message below, or reach me by email or LinkedIn.",
  tagline:
    "I keep projects, teams and international clients moving: on time, on SLA, and on the same page.",
  summary:
    "Project and operations professional with 4+ years of experience in 24/7 service delivery, project coordination and international client operations, having progressed from Operations Executive to Project & Operations Manager. Led teams of 10–20 people and moderation operations that maintained 99.998% accuracy across 2.1 million images and videos. Contributed to expanding a German client’s engagement from 1 to 7 service areas, and managed brand-protection delivery covering Gucci, Louis Vuitton and Celine product listings. Led events and workshops for 200+ students, and coordinated operations for a NASA Space Apps Challenge local event with 550+ students.",
};

export const stats = [
  { value: "4+", label: "Years in 24/7 service delivery and project coordination" },
  { value: "2.1M", label: "Images and videos moderated at 99.998% accuracy" },
  { value: "1 → 7", label: "Service areas for a German client" },
  { value: "550+", label: "Students at NASA Space Apps Erode" },
];

export const competencies = [
  {
    title: "Project & Operations Management",
    items: ["Project Planning", "Project Coordination", "Scheduling", "Milestone Tracking", "Risk and Issue Management", "Resource Allocation", "Budget and Expense Tracking", "Agile and SDLC"],
  },
  {
    title: "Team & Stakeholder Management",
    items: ["Team Leadership", "Shift Scheduling", "Training and Onboarding", "International Client Coordination", "Stakeholder Management", "Vendor Management", "Procurement"],
  },
  {
    title: "Service Delivery & Quality Management",
    items: ["24/7 Operations", "SLA and KPI Monitoring", "Escalation Management", "Process Improvement", "Quality Assurance", "Software Testing", "Defect Tracking"],
  },
  {
    title: "Event & Workshop Operations",
    items: ["Event Planning", "Workshop Coordination", "Logistics", "Volunteer Management"],
  },
  {
    title: "Reporting & Analytics",
    items: ["Performance Reporting", "Microsoft Excel", "Google Sheets", "Power BI"],
  },
];

export const tools = [
  { group: "Project Management", items: ["Jira", "Confluence", "Microsoft Project", "Asana", "Trello", "Notion"] },
  { group: "Reporting & Analytics", items: ["Microsoft Excel", "Google Sheets", "Power BI", "Microsoft PowerPoint"] },
  { group: "Collaboration", items: ["Microsoft Teams", "SharePoint", "Slack"] },
  {
    group: "AI-Assisted Productivity",
    items: [
      "Working proficiency with AI tools for research, planning, documentation, data analysis, reporting and workflow improvement; output reviewed for accuracy.",
    ],
  },
];

export type Project = {
  name: string;
  client: string;
  role: string;
  summary: string;
  points: string[];
  tags: string[];
  /** Optional public link shown in the case panel. */
  link?: string;
};

export const projects: Project[] = [
  {
    name: "24/7 Social Platform Moderation Operations",
    client: "Jodel",
    role: "Project & Operations Manager · 2024 – 2026",
    summary: "Delivered uninterrupted, consistent moderation coverage across three daily shifts.",
    points: [
      "Maintained 99.998% project-level accuracy across 2.1 million images and videos during the engagement.",
      "Managed client escalations, acknowledged within 5–10 minutes and resolved within the same shift.",
      "Acted as primary client contact for root-cause resolution and daily, weekly and monthly performance reporting.",
    ],
    tags: ["24/7 Ops", "99.998% accuracy", "Reporting"],
  },
  {
    name: "E-commerce and Marketplace Operations",
    client: "Brandback",
    role: "Client-facing operations",
    summary: "Contributed to expanding the client’s engagement from 1 to 7 operational service areas.",
    points: [
      "Worked directly with the German client team on operational requirements, service delivery and project reporting throughout the 30+ month engagement.",
    ],
    tags: ["E-commerce", "1 → 7 services", "30+ months"],
  },
  {
    name: "Brand Protection Operations",
    client: "Navee",
    role: "Client-facing delivery",
    summary:
      "Managed client-facing delivery for brand protection covering Gucci, Louis Vuitton and Celine product listings on global marketplaces such as eBay, OLX and Alibaba.",
    points: [
      "Coordinated quality standards, SLA commitments, reporting and escalations.",
      "Supported image labelling and product categorisation for the client’s machine-learning platform.",
      "Received client appreciation for successful delivery of luxury-brand protection work.",
    ],
    tags: ["Luxury brands", "SLA", "Award"],
  },
  {
    name: "Events and Workshop Management",
    client: "araCreate Academy",
    role: "Event & workshop lead",
    summary:
      "Led event execution and weekend workshops for 200+ students across multiple schools and colleges, including a 10-day bootcamp at VCET college.",
    points: [
      "Managed event planning and readiness, coordinating trainers, curriculum, industry partners, component suppliers, equipment, documentation, logistics and quality checks.",
    ],
    tags: ["Events", "200+ students", "Bootcamp"],
  },
  {
    name: "International Space Apps Challenge – Erode Local Event",
    client: "NASA",
    role: "Event operations · November 2026",
    summary:
      "Coordinated event operations for the Erode, India, local event of this annual global hackathon for 550+ students, covering registration, venue, logistics and scheduling.",
    points: ["Managed the volunteers supporting event delivery."],
    tags: ["Hackathon", "550+ students", "Volunteers"],
  },
  {
    name: "Digital Systems Upgrade",
    client: "Bernhard Halle Nachfl. GmbH",
    role: "Project coordination & testing",
    summary: "Supported project planning, scheduling, stakeholder communication and milestone tracking.",
    points: ["Validated functionality, reported defects and retested fixes."],
    tags: ["Planning", "Stakeholders", "QA"],
  },
];

export const experience = [
  {
    role: "Project & Operations Manager",
    company: "araCreate Group",
    focus: "Projects, Operations & Stakeholders",
    period: "Oct 2024 – Dec 2026",
    points: [
      "Planned and coordinated projects across multiple workstreams, managing timelines, milestones, deliverables and dependencies through to closure.",
      "Led 24/7 moderation operations for Jodel, a social platform, owning service delivery and client communication.",
      "Coordinated stakeholders across international clients, internal teams, vendors, suppliers and business partners.",
      "Oversaw resource allocation, risks, issues and change requests, together with budget planning, expense tracking, vendor quotations and procurement.",
      "Led araCreate Academy events and workshops, and coordinated operations for a NASA Space Apps local event.",
      "Designed and delivered QA intern training, including a 90-minute course on SDLC, Agile and user stories.",
      "Maintained project documentation, performance reports, quality checks and delivery updates.",
    ],
  },
  {
    role: "Operations Team Lead",
    company: "araCreate Group",
    focus: "Team & Operations Leadership",
    period: "Feb 2024 – Sep 2024",
    points: [
      "Led a team of 10–20 people across six service areas: content moderation, fraud detection, brand protection, data enrichment, lead generation and e-commerce support.",
      "Allocated workloads and scheduled shifts to maintain 24/7 service delivery.",
      "Monitored team performance, productivity, KPIs and quality standards, and prepared performance reports and delivery updates for senior management.",
      "Managed client communication, escalations and cross-functional coordination.",
      "Supported team training, onboarding and process improvements.",
    ],
  },
  {
    role: "Senior Operations & Quality Analyst",
    company: "araCreate Group",
    focus: "Quality & Operational Workflows",
    period: "Dec 2022 – Jan 2024",
    points: [
      "Managed quality and operational workflows for international projects in content moderation, fraud detection and product data enrichment.",
      "Monitored accuracy, productivity and guideline compliance; prepared daily performance and quality reports.",
      "Handled escalations and errors, and supported team training, knowledge sharing and process improvements.",
    ],
  },
  {
    role: "Operations Executive",
    company: "araCreate Group",
    focus: "Frontline Operations",
    period: "Sep 2021 – Mar 2022",
    points: [
      "Executed content moderation, image and text classification, data labelling and product data enrichment for international client projects.",
      "Conducted data validation, product research and fraud identification against client guidelines, meeting accuracy and productivity targets through SOP-driven workflows.",
    ],
  },
];

export const education = {
  degree: "B.Sc. Information Technology",
  school: "Bharathidasan College of Arts and Science, Erode, India",
  period: "2018 – 2021",
};

export const award = {
  name: "Client Appreciation – Navee Brand Protection Project",
  detail: "Received client appreciation for successful delivery of luxury-brand protection work.",
};

export const languages = ["Tamil – full professional fluency", "English – professional working proficiency"];

// Globe: home base and the places client work connected to.
export const globe = {
  home: { name: "Erode, India", lat: 11.34, lng: 77.72 },
  links: [
    { name: "Germany", note: "Bernhard Halle · Jodel · Brandback", lat: 52.52, lng: 13.4 },
    { name: "France", note: "Louis Vuitton · Celine", lat: 48.86, lng: 2.35 },
    { name: "Italy", note: "Gucci", lat: 43.77, lng: 11.25 },
  ],
};
