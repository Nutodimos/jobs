export type CaseTone = "danger" | "warn" | "ok" | "accent";

export interface CaseStudy {
  id: string;
  number: string;
  shortLabel: string;
  title: string;
  context: string;
  signal: string;
  tone: CaseTone;
  customerMessage: {
    sender: string;
    body: string;
  };
  customerReply: {
    paragraphs: string[];
  };
  engineeringNote: {
    label: string;
    signal: string;
    tenantImpact: string;
    reproSteps: string[];
    workaround: string;
    resolution: string;
  };
}

export interface HttpErrorRow {
  status: string;
  meaning: string;
  commonCause: string;
  firstAction: string;
  tone: CaseTone;
}

export interface OnboardingStage {
  step: number;
  title: string;
  owner: string;
  outcome: string;
}

export const CASE_STUDIES: CaseStudy[] = [
  {
    id: "case-1-auth-rbac",
    number: "01",
    shortLabel: "401 / 403 Auth & RBAC",
    title: "HTTP 401 / 403: Expired API Token & Multi-Tenant RBAC Scope Error",
    context: "Multi-tenant REST API (CeVo-style)",
    signal: "HTTP 401 -> 403",
    tone: "danger",
    customerMessage: {
      sender: "Operations Lead, Civic Ballot Tenant",
      body: "Our nightly export script started failing with 401 Unauthorized this morning after running fine all month. I swapped in a teammate's API key to keep things moving, and now the audit-log endpoint returns 403 Forbidden instead.",
    },
    customerReply: {
      paragraphs: [
        "Thanks for sharing what you tested. Both status codes point to two separate permission checks rather than an outage.",
        "The initial 401 Unauthorized means the original service token expired or was revoked. Your teammate's key authenticated successfully, which is why it moved past 401, but returned 403 Forbidden because their account holds a Viewer role rather than the Admin scope required for audit-log exports.",
        "Next steps: generate a new scoped service token under a Tenant Admin account in Workspace Settings > API Tokens, update the Authorization header in your export script, and revoke the temporary personal key. While you update the script, you can download today's audit log directly as CSV from the Admin UI.",
      ],
    },
    engineeringNote: {
      label: "Internal Resolution Note",
      signal: "HTTP 401 (token_expired) -> HTTP 403 (insufficient_scope) on GET /v1/tenants/{id}/audit-logs",
      tenantImpact: "Single tenant nightly export job blocked; live voting and portal logins unaffected.",
      reproSteps: [
        "Call GET /v1/tenants/{id}/audit-logs with expired service token -> returns 401 token_expired.",
        "Repeat request with valid Viewer-scoped user token -> passes authn, fails RBAC check with 403 insufficient_scope.",
        "Verify with Tenant Admin token -> returns 200 OK.",
      ],
      workaround: "Export audit logs manually via Admin Dashboard > Audit Trail > Export CSV until service token is rotated.",
      resolution: "Confirmed strict tenant RBAC isolation behaved as intended. Guided customer to issue an Admin-scoped service token and add expiry reminder.",
    },
  },
  {
    id: "case-2-rate-limit",
    number: "02",
    shortLabel: "429 Rate Limit",
    title: "HTTP 429: API Rate Limit Exceeded During Bulk Import",
    context: "Bulk member import workflow",
    signal: "HTTP 429",
    tone: "warn",
    customerMessage: {
      sender: "IT Coordinator, Northbridge Union",
      body: "We are importing 4,000 member records ahead of tomorrow's rollout. Roughly half went through, and now every API call is failing with 429 Too Many Requests. Did we corrupt the records already uploaded?",
    },
    customerReply: {
      paragraphs: [
        "Your existing records are safe, and none of the previously saved entries were corrupted. A 429 Too Many Requests response means the workspace hit its per-minute request cap, so the API temporarily paused new writes to keep the platform responsive.",
        "Our import guide recommends sending records via the batch endpoint (up to 100 records per request) instead of one request per person, or pausing for the duration shown in the Retry-After response header with exponential backoff.",
        "Next steps: filter your CSV to the remaining unimported IDs, switch to the batch import endpoint (or add a 1-second delay with Retry-After handling), and re-run. Let us know if you need the final count verified once it completes.",
      ],
    },
    engineeringNote: {
      label: "Internal Resolution Note",
      signal: "HTTP 429 Too Many Requests (Retry-After: 45) on POST /v1/tenants/{id}/members",
      tenantImpact: "Single tenant bulk onboarding import throttled at 60 req/min; zero partial-write corruption.",
      reproSteps: [
        "Inspect tenant API logs: 480 sequential single-record POST calls fired within 8 seconds.",
        "Confirm rate limiter returned 429 with Retry-After: 45 header after burst threshold.",
        "Check committed record count in tenant workspace: 2,140 complete records saved cleanly.",
      ],
      workaround: "Split remaining 1,860 records into 19 calls of 100 items on POST /v1/tenants/{id}/members/batch.",
      resolution: "Provided batch endpoint payload example and backoff pattern; no temporary quota override required.",
    },
  },
  {
    id: "case-3-webhook-sync",
    number: "03",
    shortLabel: "Webhook & Device Sync",
    title: "Webhook / Device Sync Failure: NutoPass-Style HTTP POST Failing",
    context: "Hardware webhook sync (NutoPass-style)",
    signal: "Timeout -> HTTP 401",
    tone: "danger",
    customerMessage: {
      sender: "Site Administrator, Harbor Logistics",
      body: "We plugged in the new entrance attendance reader this morning. Staff badges beep when scanned, but zero check-ins are appearing in the web portal.",
    },
    customerReply: {
      paragraphs: [
        "Because the reader beeps on scan, the hardware is reading badges locally and queueing those events, so nothing is lost. The gap is between the reader and the web sync endpoint.",
        "Checking your workspace sync logs, no requests reached the server while the reader sat on the guest Wi-Fi subnet, which blocks outbound API traffic. After moving a test unit, requests arrived with an invalid signature error because the webhook secret on the device didn't match the current secret in your portal.",
        "Next steps: confirm the reader is on the approved corporate VLAN with outbound HTTPS (port 443) allowed to our sync host, paste the active signing secret from Settings > Devices into the device config, and run one test badge scan.",
      ],
    },
    engineeringNote: {
      label: "Internal Escalation / Resolution Note",
      signal: "Outbound connection timeout on Guest VLAN -> HTTP 401 invalid_hmac_signature on POST /webhooks/device-sync",
      tenantImpact: "1 branch entrance reader offline from real-time sync; attendance events buffered locally on ESP32 device.",
      reproSteps: [
        "Check webhook delivery logs for device_id=dev_harbor_02: zero inbound requests during initial window.",
        "Test outbound curl from site VLAN -> port 443 blocked by local egress firewall.",
        "Re-test over unrestricted network -> POST reaches /webhooks/device-sync and fails with 401 invalid_hmac_signature.",
      ],
      workaround: "Export buffered offline scans from device admin page as CSV and upload manually if needed before firewall change.",
      resolution: "Coordinated VLAN port 443 allowlist with site IT and rotated device HMAC signing secret to match portal configuration.",
    },
  },
  {
    id: "case-4-sophos-block",
    number: "04",
    shortLabel: "Sophos App Block",
    title: "Endpoint Application-Control Block: Sophos Intercept X Blocking Approved Utility",
    context: "Endpoint security (Sophos Intercept X)",
    signal: "App Control Block",
    tone: "warn",
    customerMessage: {
      sender: "Senior Analyst, Finance Operations",
      body: "I cannot open our internal reconciliation export tool after yesterday's workstation update. A Sophos alert popped up and blocked the executable right before month-end close.",
    },
    customerReply: {
      paragraphs: [
        "I understand month-end timing is tight, so let's get you unblocked safely right away. Sophos Intercept X automatically blocks newly compiled or unsigned internal utilities until the executable is verified against our approved software list.",
        "We never turn off endpoint protection globally, so we will verify the file's SHA-256 checksum with your team lead and apply a targeted exception for that exact version.",
        "Next steps: reply with the exact file path and alert timestamp from the Sophos notification. In the meantime, you can export the same reconciliation sheet from the approved web portal so your close schedule stays on track.",
      ],
    },
    engineeringNote: {
      label: "Internal Security Escalation Note",
      signal: "Sophos Endpoint Event: Application Control / Behavioral block on C:\\Tools\\recon-export\\recon-export.exe",
      tenantImpact: "3 Finance Operations workstations blocked from running local v2.4 binary; core banking systems unaffected.",
      reproSteps: [
        "Launch recon-export.exe (v2.4, unsigned internal build) on compliant Windows workstation.",
        "Observe Sophos Intercept X Application Control block logged in Sophos Central.",
        "Compare binary SHA-256 hash against previous approved v2.3 build -> hash changed after update.",
      ],
      workaround: "Direct analysts to the browser-based Finance Reconciliation portal export while SHA-256 exception is reviewed.",
      resolution: "Verified SHA-256 hash with application owner and scoped a Sophos Central allowlist policy to the exact hash and path.",
    },
  },
  {
    id: "case-5-sso-onboarding",
    number: "05",
    shortLabel: "SSO & RBAC Onboarding",
    title: "Enterprise Client Onboarding: Initial SSO & Role-Based Access Setup",
    context: "Enterprise client onboarding",
    signal: "SAML 2.0 & RBAC",
    tone: "accent",
    customerMessage: {
      sender: "Identity Admin, Crestline Health",
      body: "We connected Okta SAML 2.0 for our pilot group and everyone can sign in cleanly. However, our three team managers are landing with Viewer access instead of Admin permissions.",
    },
    customerReply: {
      paragraphs: [
        "Great news that SAML sign-in is working on the first pass. That confirms your Entity ID, ACS URL, and certificate are all configured correctly.",
        "When an identity provider doesn't pass a matching group claim in the SAML assertion, our platform defaults new logins to the least-privilege Viewer role as a safety guard. Right now, the assertion either omits the groups attribute or uses a different group label than the role mapping table expects.",
        "Next steps: in Okta SAML Attribute Statements, add an attribute named groups mapped to your app groups (e.g., app-admins), verify the matching group name under Workspace Settings > SSO Role Mapping, and test with one manager account in an incognito window.",
      ],
    },
    engineeringNote: {
      label: "Internal Onboarding Note",
      signal: "SAML 2.0 ACS 200 OK -> default RBAC fallback (role=viewer; missing groups attribute in assertion)",
      tenantImpact: "Onboarding pilot tenant only (3 managers affected); pre-production go-live.",
      reproSteps: [
        "Initiate SP-initiated SSO login with test manager account in Okta pilot group.",
        "Inspect decoded SAML assertion attributes: NameID and email present, groups attribute absent.",
        "Confirm platform RBAC provisioner assigned fallback role=viewer.",
      ],
      workaround: "Manually assign Admin role to the 3 pilot managers in Team Settings while IdP attribute statement is updated.",
      resolution: "Validated updated SAML assertion with groups claim and verified least-privilege Viewer fallback for unassigned users.",
    },
  },
];

export const HTTP_ERROR_GUIDE: {
  title: string;
  intro: string;
  rows: HttpErrorRow[];
} = {
  title: "Quick Reference: HTTP 401, 403, 429, and 500 Errors",
  intro:
    "Use this checklist to separate client-fixable authentication, permission, and throttling responses (401, 403, 429) from server-side faults (500) that need a trace ID and engineering escalation.",
  rows: [
    {
      status: "401 Unauthorized",
      meaning: "Authentication failed because the server could not verify who sent the request.",
      commonCause: "Expired API key, missing Bearer prefix, wrong webhook HMAC secret, or clock skew on signed tokens.",
      firstAction: "Verify token expiry and header format; rotate or re-paste the active secret and retry once.",
      tone: "danger",
    },
    {
      status: "403 Forbidden",
      meaning: "Authentication succeeded, but this identity lacks permission for the resource.",
      commonCause: "Viewer-scoped token calling an Admin endpoint, cross-tenant ID mismatch, or missing SAML role mapping.",
      firstAction: "Check the user's RBAC role and tenant ID against the endpoint's required scope.",
      tone: "danger",
    },
    {
      status: "429 Too Many Requests",
      meaning: "Request rate exceeded the workspace's per-minute burst limit.",
      commonCause: "Tight import loops firing single-record writes without batching or backoff.",
      firstAction: "Read the Retry-After header, pause for the requested seconds, and switch to batch endpoints.",
      tone: "warn",
    },
    {
      status: "500 Internal Server Error",
      meaning: "An unhandled exception occurred on the server while processing a valid request.",
      commonCause: "Unexpected payload edge case, downstream dependency timeout, or service regression.",
      firstAction: "Confirm request payload is valid, capture the timestamp and X-Request-Id, and escalate with repro steps.",
      tone: "accent",
    },
  ],
};

export const ONBOARDING_KICKOFF_STEPS: OnboardingStage[] = [
  {
    step: 1,
    title: "Kickoff",
    owner: "Implementation + Client Lead",
    outcome: "Confirm timeline, success criteria, and named technical point of contact.",
  },
  {
    step: 2,
    title: "Requirements",
    owner: "Client IT + Security",
    outcome: "Inventory tenant domains, data import volume, webhook endpoints, and firewall allowlists.",
  },
  {
    step: 3,
    title: "RBAC & SSO Setup",
    owner: "Client IAM + Support",
    outcome: "Configure SAML 2.0 metadata, map identity groups to roles, and verify least-privilege defaults.",
  },
  {
    step: 4,
    title: "End-to-End Test",
    owner: "Implementation + Pilot Users",
    outcome: "Run test logins, scoped API calls, and batch/webhook deliveries in a sandbox or pilot tenant.",
  },
  {
    step: 5,
    title: "Go-Live Handoff",
    owner: "Support + Account Owner",
    outcome: "Share runbook, confirm escalation channels, and transition cleanly into steady-state support.",
  },
];

export const LOOM_WALKTHROUGH = {
  title: "3-Minute Ticket Triage Walkthrough",
  duration: "3 min",
  summary:
    "Screen recording in a Help Scout sandbox walking through how I read a customer ticket, verify the HTTP signal, draft a plain-English reply, and write a clean engineering escalation note.",
  chapters: [
    "0:00  Reading the customer message and spotting missing context",
    "0:50  Checking HTTP status, tenant scope, and repro steps",
    "1:45  Writing an empathetic, actionable reply without jargon",
    "2:30  Formatting the internal engineering escalation note",
  ],
  embedUrl: null as string | null,
};

export function formatEngineeringNoteForCopy(item: CaseStudy): string {
  const { engineeringNote } = item;
  const steps = engineeringNote.reproSteps
    .map((step, index) => `${index + 1}. ${step}`)
    .join("\n");

  return [
    `${item.title}`,
    `Signal: ${engineeringNote.signal}`,
    `Tenant Impact: ${engineeringNote.tenantImpact}`,
    "",
    "Repro Steps:",
    steps,
    "",
    `Workaround: ${engineeringNote.workaround}`,
    `Resolution: ${engineeringNote.resolution}`,
  ].join("\n");
}
