export type RiskRating = "Low" | "Medium" | "High";

export interface CoreRiskRow {
  id: string;
  risk: string;
  summary: string;
  inherentRating: RiskRating;
  inherentScore: number;
  residualRating: RiskRating;
  residualScore: number;
  primaryControl: string;
  iso27001: string;
  nistCsf: string;
  owner: string;
  status: "Monitored" | "In Remediation";
}

export type SigControlStatus = "Implemented" | "Partial (Compensating Control)";

export interface SigLiteAnswer {
  id: string;
  topic: string;
  question: string;
  status: SigControlStatus;
  answer: string;
  compensatingControl: string | null;
  evidenceRef: string;
}

export interface AwarenessKpi {
  label: string;
  target: string;
}

export interface AiGovernanceItem {
  nistFunction: "Govern" | "Map" | "Measure" | "Manage";
  control: string;
  requirement: string;
}

export const GRC_SCOPE_NOTE =
  "These assurance artifacts model a representative multi-tenant B2B SaaS platform and contain no confidential employer or customer data.";

export const CORE_RISKS: CoreRiskRow[] = [
  {
    id: "RSK-01",
    risk: "Phishing-Induced Credential Compromise",
    summary:
      "Adversary-in-the-middle phishing kits capturing session cookies or TOTP tokens from remote staff.",
    inherentRating: "High",
    inherentScore: 20,
    residualRating: "Medium",
    residualScore: 9,
    primaryControl:
      "Phishing-resistant FIDO2/WebAuthn MFA for privileged roles, device-bound conditional access, and monthly role-based phishing drills.",
    iso27001: "A.6.3, A.8.5",
    nistCsf: "PR.AA-03, PR.AT-01",
    owner: "Security Operations",
    status: "In Remediation",
  },
  {
    id: "RSK-02",
    risk: "Cross-Tenant RBAC Access Misconfiguration",
    summary:
      "API endpoints honoring client-supplied organization headers without verifying signed token tenant claims.",
    inherentRating: "High",
    inherentScore: 20,
    residualRating: "Low",
    residualScore: 6,
    primaryControl:
      "Server-side tenant middleware binds every query to signed JWT org claims and enforces automated cross-tenant 403 integration tests in CI.",
    iso27001: "A.5.15, A.8.2",
    nistCsf: "PR.AA-05",
    owner: "Platform Engineering",
    status: "Monitored",
  },
  {
    id: "RSK-03",
    risk: "Unapproved Workstation Binary Execution",
    summary:
      "Unsigned scripts or unverified CLI binaries executed outside managed package registries on corporate endpoints.",
    inherentRating: "High",
    inherentScore: 16,
    residualRating: "Low",
    residualScore: 6,
    primaryControl:
      "EDR behavioral blocking, signed-binary allowlisting via MDM, and removal of standing local administrator rights.",
    iso27001: "A.8.7, A.8.19",
    nistCsf: "PR.PS-05, DE.CM-09",
    owner: "Endpoint Security",
    status: "Monitored",
  },
  {
    id: "RSK-04",
    risk: "Unencrypted Backup Snapshots",
    summary:
      "Manual snapshot creation or infrastructure drift bypassing default KMS encryption and private access policies.",
    inherentRating: "High",
    inherentScore: 15,
    residualRating: "Low",
    residualScore: 4,
    primaryControl:
      "Organization cloud policy denies unencrypted storage writes and public ACLs; automated drift checks alert within 15 minutes.",
    iso27001: "A.8.13, A.8.24",
    nistCsf: "PR.DS-01, PR.DS-10",
    owner: "Cloud Infrastructure",
    status: "Monitored",
  },
  {
    id: "RSK-05",
    risk: "Incomplete Administrative Audit Logs",
    summary:
      "Privileged role changes, impersonation events, or token revocations omitted from centralized tamper-evident logs.",
    inherentRating: "High",
    inherentScore: 16,
    residualRating: "Medium",
    residualScore: 8,
    primaryControl:
      "Append-only UTC JSON audit pipeline logs actor, tenant scope, source IP, and before/after diffs with 365-day immutable retention.",
    iso27001: "A.8.15, A.8.16",
    nistCsf: "DE.CM-01, DE.AE-02",
    owner: "Platform Security",
    status: "Monitored",
  },
  {
    id: "RSK-06",
    risk: "Unvetted AI Tool Data Leakage",
    summary:
      "Staff pasting customer support payloads, internal schemas, or credentials into unapproved consumer AI interfaces.",
    inherentRating: "High",
    inherentScore: 20,
    residualRating: "Medium",
    residualScore: 9,
    primaryControl:
      "Approved enterprise zero-data-retention AI workspace paired with browser DLP secret-pattern alerts and acceptable-use policy.",
    iso27001: "A.5.12, A.5.19",
    nistCsf: "GV.RM-06, PR.DS-02",
    owner: "GRC & AI Governance",
    status: "In Remediation",
  },
];

export const SIG_LITE_ANSWERS: SigLiteAnswer[] = [
  {
    id: "SIG-01",
    topic: "SSO & MFA",
    question:
      "Does the platform enforce enterprise SSO (SAML 2.0 / OIDC) and phishing-resistant MFA for internal administrators?",
    status: "Implemented",
    answer:
      "SAML 2.0 and OIDC federation are live for Okta and Entra ID with SCIM deprovisioning; all production administrators authenticate with FIDO2 hardware keys.",
    compensatingControl: null,
    evidenceRef: "SOC 2 CC6.1 · IdP Policy Export",
  },
  {
    id: "SIG-02",
    topic: "Encryption at Rest & Transit",
    question:
      "Is customer data encrypted in transit via TLS 1.2+ and at rest with AES-256 and managed key rotation?",
    status: "Implemented",
    answer:
      "All public endpoints enforce TLS 1.2/1.3 AEAD ciphers with HSTS; primary datastores, object buckets, and snapshots use AES-256-GCM with 365-day KMS rotation.",
    compensatingControl: null,
    evidenceRef: "TLS Scan Report · Cloud KMS Config",
  },
  {
    id: "SIG-03",
    topic: "Multi-Tenant Isolation",
    question:
      "Are logical tenant boundaries enforced at the data-access layer and tested against cross-tenant IDOR?",
    status: "Implemented",
    answer:
      "Every tenant-scoped request validates signed organization claims and applies mandatory row-level tenant predicates, verified by annual external penetration tests.",
    compensatingControl: null,
    evidenceRef: "Annual PenTest Summary · CI Isolation Suite",
  },
  {
    id: "SIG-04",
    topic: "Automated Backups & Restore Testing",
    question:
      "Are encrypted backups executed automatically across regions with full end-to-end failover exercises?",
    status: "Partial (Compensating Control)",
    answer:
      "Daily encrypted snapshots and hourly point-in-time recovery logs replicate across regions, and single-region checksum restores run weekly. Full multi-region failover drills run semi-annually rather than quarterly.",
    compensatingControl:
      "Compensating control: Immutable cross-region write-ahead log replication paired with automated weekly restore verification alerts and documented 4-hour RTO runbooks.",
    evidenceRef: "Backup Checksum Log · BCP Runbook",
  },
  {
    id: "SIG-05",
    topic: "Security Logging & Retention",
    question:
      "Are immutable security audit logs retained for 12+ months with real-time push streaming to customer SIEMs?",
    status: "Partial (Compensating Control)",
    answer:
      "Tamper-evident WORM storage retains UTC-normalized admin, auth, and permission logs for 365 days. Native push streaming to external SIEMs is in rollout.",
    compensatingControl:
      "Compensating control: Customers pull incremental events via the paginated Audit API on a 5-minute polling interval with HMAC-signed delivery receipts.",
    evidenceRef: "WORM Retention Policy · Audit API Spec",
  },
  {
    id: "SIG-06",
    topic: "Vulnerability Patching Cadence",
    question:
      "Are critical and high CVEs across containers, dependencies, and endpoints remediated within defined SLAs?",
    status: "Implemented",
    answer:
      "Critical CVEs are patched within 48 hours and High CVEs within 14 days via automated CI dependency scanning, base-image rebuilds, and MDM browser/OS enforcement.",
    compensatingControl: null,
    evidenceRef: "Vulnerability SLA Policy · CI Scan Log",
  },
  {
    id: "SIG-07",
    topic: "Incident Notification SLA",
    question:
      "Is there a documented incident response plan guaranteeing customer security notification within 72 hours?",
    status: "Implemented",
    answer:
      "A tested Incident Response Plan defines P1 escalation paths across engineering, security, and legal with contractual <= 72-hour breach notification templates.",
    compensatingControl: null,
    evidenceRef: "IR Tabletop Report · DPA Annex 3",
  },
  {
    id: "SIG-08",
    topic: "Quarterly Access Reviews",
    question:
      "Are privileged production, repository, and administrative tenant permissions reviewed and recertified quarterly?",
    status: "Implemented",
    answer:
      "Automated entitlement exports generate quarterly manager sign-off tickets for production cloud roles, source control maintainers, and support tooling within 10 business days.",
    compensatingControl: null,
    evidenceRef: "Q2 Entitlement Recertification Log",
  },
];

export const AWARENESS_KPIS: AwarenessKpi[] = [
  { label: "Simulation click rate", target: "< 3.0%" },
  { label: "Phish report rate", target: "> 35%" },
  { label: "SOC triage SLA", target: "< 15 min" },
];

export const AWARENESS_REMEDIATION_LOOP: string[] = [
  "Monthly role-contextual simulations covering SSO credential lures, invoice spoofing, and MFA fatigue.",
  "Just-in-time 3-minute micro-coaching triggered within 48 hours of a click, focusing on domain and urgency cues without punitive framing.",
  "One-click mail client reporting routes suspicious messages to security triage for IOC extraction and mailbox purge.",
  "Repeat-click or high-exposure cohorts transition directly to FIDO2 hardware keys to close residual human risk.",
];

export const AI_GOVERNANCE_CHECKLIST: AiGovernanceItem[] = [
  {
    nistFunction: "Govern",
    control: "Approved AI Registry",
    requirement:
      "Restrict internal use to vetted enterprise workspaces covered by signed DPAs and zero-data-retention terms.",
  },
  {
    nistFunction: "Map",
    control: "Data Classification Gate",
    requirement:
      "Prohibit customer PII, tenant credentials, and proprietary source secrets from entering unapproved LLM prompts.",
  },
  {
    nistFunction: "Measure",
    control: "DLP & Output Review",
    requirement:
      "Monitor browser egress for secret patterns and test AI-assisted workflows against prompt injection and data leakage.",
  },
  {
    nistFunction: "Manage",
    control: "Human-in-the-Loop Sign-off",
    requirement:
      "Require explicit operator confirmation before any AI-drafted output modifies permissions, billing, or external customer tickets.",
  },
];
