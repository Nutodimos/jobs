export interface TimelineEntry {
  id: string;
  role: string;
  organization: string;
  period: string;
  location: string;
  category: "Banking InfoSec" | "Leadership" | "Systems Delivery" | "Engineering";
  summary: string;
  outcomes: string[];
}

export interface ProjectEntry {
  id: string;
  name: string;
  period: string;
  stack: string[];
  summary: string;
  securityNote: string;
}

export const PROFILE = {
  name: "Somidotun Aina",
  headline: "Systems delivery, security governance, and technical enablement",
  subheadline:
    "Computer Engineering graduate and former Information Security Officer at Greenwich Merchant Bank. I bridge enterprise security controls, multi-tenant software delivery, and clear technical communication for remote SaaS teams.",
  email: "somidotunaina@gmail.com",
  location: "Lagos, Nigeria",
  timezone: "WAT (UTC+1 · Full EMEA overlap)",
  degree: "B.Eng, Computer Engineering, University of Ilorin (Jun 2021 - Aug 2026)",
  certification: "Sophos Certified Engineer",
};

export const TIMELINE: TimelineEntry[] = [
  {
    id: "independent-systems",
    role: "Technical Implementation & Systems Lead",
    organization: "Independent Systems & Security Projects (Orvilyn)",
    period: "Nov 2025 – Present",
    location: "Remote · Lagos",
    category: "Systems Delivery",
    summary:
      "Designed, documented, and delivered multi-tenant web platforms and hardware-integrated attendance systems with role-based access control and structured client handoff.",
    outcomes: [
      "Shipped CeVo (Apr 2026 – Jul 2026): security-audited multi-tenant voting platform with strict tenant isolation and RBAC audit trails.",
      "Shipped NutoPass (Nov 2025 – Jul 2026): multi-tenant biometric attendance platform built with Next.js, Prisma, and ESP32 hardware.",
      "Delivered AHEFSS Archive (2026): live institutional archive with an administrative control panel and onboarding runbooks.",
    ],
  },
  {
    id: "cesa-president",
    role: "President",
    organization: "Computer Engineering Students' Association (CESA), University of Ilorin",
    period: "Oct 2025 – Oct 2026",
    location: "Ilorin, Nigeria",
    category: "Leadership",
    summary:
      "Directed technical operations, governance, and stakeholder communication across an engineering association of 300+ members.",
    outcomes: [
      "Coordinated cross-functional committees, event delivery schedules, and technical onboarding for 300+ engineering students.",
      "Authored clear governance documentation, operational handoff guides, and member communications.",
    ],
  },
  {
    id: "greenwich-bank",
    role: "Information Security Officer",
    organization: "Greenwich Merchant Bank",
    period: "Apr 2025 – Sep 2025",
    location: "Lagos State, Nigeria",
    category: "Banking InfoSec",
    summary:
      "Executed endpoint compliance, security log triage, and bank-wide phishing awareness inside a CBN-regulated merchant banking environment.",
    outcomes: [
      "Administered Sophos endpoint protection and approved application-control compliance across bank workstations.",
      "Triaged security event logs and resolved staff access and endpoint escalations with clear technical documentation.",
      "Delivered plain-language anti-phishing awareness campaigns for non-technical banking staff.",
    ],
  },
  {
    id: "paktim-group",
    role: "Engineering Intern",
    organization: "Paktim Group",
    period: "Aug 2024 – Oct 2024",
    location: "Lagos State, Nigeria",
    category: "Engineering",
    summary:
      "Supported power and smart-grid engineering project workflows and technical documentation alongside senior engineers.",
    outcomes: [
      "Documented electrical and smart-grid engineering procedures and supported client-facing project deliverables.",
      "Maintained structured technical checklists and assembly automation notes for cross-team review.",
    ],
  },
];

export const PROJECTS: ProjectEntry[] = [
  {
    id: "cevo",
    name: "CeVo",
    period: "Apr 2026 – Jul 2026",
    stack: ["Multi-Tenant RBAC", "REST API", "Audit Logging", "TypeScript"],
    summary:
      "Security-audited multi-tenant voting platform designed with strict tenant boundaries, role permissions, and verifiable audit trails.",
    securityNote: "RBAC isolation, token scoping, and pre-launch security review.",
  },
  {
    id: "nutopass",
    name: "NutoPass",
    period: "Nov 2025 – Jul 2026",
    stack: ["Next.js", "Prisma", "ESP32 Hardware", "Webhooks"],
    summary:
      "Multi-tenant biometric attendance platform bridging ESP32 edge hardware with a real-time administrative web portal.",
    securityNote: "Device authentication, tenant-scoped records, and reliable sync recovery.",
  },
  {
    id: "ahefss",
    name: "AHEFSS Archive",
    period: "2026",
    stack: ["Web App", "Admin Control Panel", "Access Control"],
    summary:
      "Live institutional archive platform equipped with an administrative control panel for structured content governance and handoff.",
    securityNote: "Role-gated administrative workflows and reversible archival patterns.",
  },
];

export const TRACKS = [
  {
    href: "/implementation",
    title: "SaaS Implementation & L2 Support",
    summary:
      "Five written ticket triage and escalation case studies, a concise HTTP error troubleshooting guide, and a 5-step client onboarding kickoff checklist.",
    highlights: ["HTTP 401/403/429 & webhook triage", "Sophos endpoint & RBAC setup", "Customer replies + engineering escalations"],
  },
  {
    href: "/docs",
    title: "API & Security Documentation",
    summary:
      "Clean Docs-as-Code reference for the anonymized CeVo multi-tenant REST API with a 5-minute quickstart, downloadable OpenAPI 3.1 YAML, and live /llms.txt.",
    highlights: ["3 core OpenAPI 3.1 endpoints", "5-minute quickstart + error guide", "Downloadable YAML & /llms.txt"],
  },
  {
    href: "/grc",
    title: "GRC & Security Assurance",
    summary:
      "One-page security assurance pack with six SaaS risks, eight core vendor security answers, and downloadable CSV spreadsheets ready for Excel or Sheets.",
    highlights: ["6 SaaS risks (ISO 27001 / NIST CSF)", "8 SIG Lite vendor security answers", "Downloadable .csv register & scorecard"],
  },
];
