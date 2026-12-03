export type HttpMethod = "POST";
export type ResponseTone = "ok" | "danger";

export interface KeyFieldSpec {
  name: string;
  location: "body" | "header";
  type: string;
  required: boolean;
  description: string;
}

export interface EndpointResponse {
  status: number;
  label: string;
  tone: ResponseTone;
  description: string;
  payload: string;
}

export interface ApiEndpoint {
  id: string;
  method: HttpMethod;
  path: string;
  title: string;
  summary: string;
  scope: string;
  requiredHeaders: string[];
  keyFields: KeyFieldSpec[];
  examples: {
    curl: string;
    typescript: string;
  };
  responses: EndpointResponse[];
}

export interface QuickstartStep {
  step: number;
  title: string;
  summary: string;
  endpointRef: string;
  curl: string;
  expectedNote: string;
}

export interface ErrorCodeRow {
  status: string;
  code: string;
  cause: string;
  resolution: string;
  tone: "danger" | "warn";
}

export const API_METADATA = {
  title: "CeVo Multi-Tenant Voting & RBAC API",
  subtitle:
    "Anonymized Docs-as-Code reference covering tenant-scoped token issuance, election provisioning, and idempotent ballot submission.",
  version: "OpenAPI 3.1.0 · v1.4",
  baseUrl: "https://api.cevo-platform.example",
  authScheme: "OAuth 2.0 Client Credentials + Tenant-Pinned RS256 JWT (900s TTL)",
  tenantRule:
    "Tenant-scoped requests require parity between the JWT tid claim, X-Tenant-ID header, and {tenantId} path parameter.",
};

export const QUICKSTART_STEPS: QuickstartStep[] = [
  {
    step: 1,
    title: "Get scoped token",
    summary:
      "Exchange service credentials for an RS256 bearer token pinned to a single tenant and least-privilege scopes.",
    endpointRef: "POST /v1/auth/token",
    curl: `export CEVO_TOKEN=$(curl -s -X POST https://api.cevo-platform.example/v1/auth/token \\
  -H "Content-Type: application/json" \\
  -d '{
    "grant_type": "client_credentials",
    "client_id": "cli_tenant_admin_01",
    "client_secret": "'"$CEVO_CLIENT_SECRET"'",
    "tenant_id": "ten_7f3c91a0",
    "scope": "elections:write ballots:cast"
  }' | jq -r '.access_token')`,
    expectedNote: "Returns HTTP 200 with access_token, expires_in: 900, and tenant_id: ten_7f3c91a0.",
  },
  {
    step: 2,
    title: "Create tenant election",
    summary:
      "Provision an election window with blinded ballot receipts enabled and pass X-Tenant-ID alongside the bearer token.",
    endpointRef: "POST /v1/tenants/{tenantId}/elections",
    curl: `curl -X POST https://api.cevo-platform.example/v1/tenants/ten_7f3c91a0/elections \\
  -H "Authorization: Bearer $CEVO_TOKEN" \\
  -H "X-Tenant-ID: ten_7f3c91a0" \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "Q3 Engineering Standards Committee",
    "opens_at": "2026-07-01T08:00:00Z",
    "closes_at": "2026-07-07T20:00:00Z",
    "anonymity_mode": "blinded_receipt",
    "candidates": [
      { "id": "cand_01", "display_name": "Amaka Okafor" },
      { "id": "cand_02", "display_name": "Daniel Mensah" }
    ]
  }'`,
    expectedNote: "Returns HTTP 201 with election_id (elc_2026_eng_q3) and audit_event_id.",
  },
  {
    step: 3,
    title: "Cast idempotent ballot",
    summary:
      "Generate one UUIDv4 Idempotency-Key per vote attempt and submit a blinded voter_token_hash so retries never double-count.",
    endpointRef: "POST /v1/tenants/{tenantId}/ballots",
    curl: `IDEMPOTENCY_KEY=$(uuidgen)
curl -X POST https://api.cevo-platform.example/v1/tenants/ten_7f3c91a0/ballots \\
  -H "Authorization: Bearer $CEVO_TOKEN" \\
  -H "X-Tenant-ID: ten_7f3c91a0" \\
  -H "Idempotency-Key: $IDEMPOTENCY_KEY" \\
  -H "Content-Type: application/json" \\
  -d '{
    "election_id": "elc_2026_eng_q3",
    "voter_token_hash": "8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4",
    "candidate_id": "cand_01"
  }'`,
    expectedNote: "Returns HTTP 201 with receipt_id and sha256 receipt_hash; replaying the same key returns the original receipt.",
  },
];

export const API_ENDPOINTS: ApiEndpoint[] = [
  {
    id: "auth-token",
    method: "POST",
    path: "/v1/auth/token",
    title: "Issue tenant-scoped access token",
    summary:
      "Exchanges OAuth 2.0 client credentials for a short-lived RS256 bearer token bound to one tenant and requested scopes.",
    scope: "Public (client_credentials)",
    requiredHeaders: ["Content-Type: application/json"],
    keyFields: [
      {
        name: "grant_type",
        location: "body",
        type: 'string ("client_credentials")',
        required: true,
        description: "OAuth 2.0 grant type; only client_credentials is accepted.",
      },
      {
        name: "client_id",
        location: "body",
        type: "string",
        required: true,
        description: "Registered integration client identifier.",
      },
      {
        name: "client_secret",
        location: "body",
        type: "string",
        required: true,
        description: "Rotated secret provisioned in the tenant security console.",
      },
      {
        name: "tenant_id",
        location: "body",
        type: "string",
        required: true,
        description: "Target tenant boundary embedded as the JWT tid claim.",
      },
      {
        name: "scope",
        location: "body",
        type: "string",
        required: true,
        description: "Space-delimited scopes (e.g., elections:write ballots:cast).",
      },
    ],
    examples: {
      curl: `curl -X POST https://api.cevo-platform.example/v1/auth/token \\
  -H "Content-Type: application/json" \\
  -d '{
    "grant_type": "client_credentials",
    "client_id": "cli_tenant_admin_01",
    "client_secret": "cevo_sec_redacted_example_94f2",
    "tenant_id": "ten_7f3c91a0",
    "scope": "elections:write ballots:cast"
  }'`,
      typescript: `const response = await fetch("https://api.cevo-platform.example/v1/auth/token", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    grant_type: "client_credentials",
    client_id: "cli_tenant_admin_01",
    client_secret: process.env.CEVO_CLIENT_SECRET,
    tenant_id: "ten_7f3c91a0",
    scope: "elections:write ballots:cast",
  }),
});

if (!response.ok) {
  throw new Error(\`Token request failed: HTTP \${response.status}\`);
}

const token = await response.json();`,
    },
    responses: [
      {
        status: 200,
        label: "200 OK",
        tone: "ok",
        description: "Tenant-pinned RS256 JWT issued for 900 seconds.",
        payload: `{
  "access_token": "eyJhbGciOiJSUzI1NiIsImtpZCI6Imtldl8yMDI2XzA0In0.eyJzdWIiOiJjbGlfdGVuYW50X2FkbWluXzAxIiwidGlkIjoidGVuXzdmM2M5MWEwIiwic2NvcGUiOiJlbGVjdGlvbnM6d3JpdGUgYmFsbG90czpjYXN0IiwiZXhwIjoxNzc1Mzk5OTAwfQ.sig_example",
  "token_type": "Bearer",
  "expires_in": 900,
  "tenant_id": "ten_7f3c91a0",
  "scope": "elections:write ballots:cast"
}`,
      },
      {
        status: 401,
        label: "401 Unauthorized",
        tone: "danger",
        description: "Client credentials invalid, expired, or rotated.",
        payload: `{
  "error": {
    "code": "AUTH_INVALID_CLIENT",
    "message": "Client authentication failed for client_id cli_tenant_admin_01.",
    "correlation_id": "req_01j9f8k2m4p7q"
  }
}`,
      },
      {
        status: 403,
        label: "403 Forbidden",
        tone: "danger",
        description: "Client is not permitted to request the specified tenant or scope.",
        payload: `{
  "error": {
    "code": "TENANT_SCOPE_DENIED",
    "message": "Client cli_tenant_admin_01 is not permitted to access tenant ten_7f3c91a0.",
    "correlation_id": "req_01j9f8k2m4p7q"
  }
}`,
      },
    ],
  },
  {
    id: "create-election",
    method: "POST",
    path: "/v1/tenants/{tenantId}/elections",
    title: "Create tenant election",
    summary:
      "Creates an election configuration with explicit UTC voting windows, ballot anonymity mode, and candidate list.",
    scope: "elections:write",
    requiredHeaders: ["Authorization: Bearer <token>", "X-Tenant-ID: <tenantId>", "Content-Type: application/json"],
    keyFields: [
      {
        name: "title",
        location: "body",
        type: "string (3..120 chars)",
        required: true,
        description: "Human-readable election title shown to eligible voters.",
      },
      {
        name: "opens_at",
        location: "body",
        type: "string (ISO 8601 UTC)",
        required: true,
        description: "UTC timestamp when ballot submission opens.",
      },
      {
        name: "closes_at",
        location: "body",
        type: "string (ISO 8601 UTC)",
        required: true,
        description: "UTC closing timestamp; must be strictly after opens_at.",
      },
      {
        name: "anonymity_mode",
        location: "body",
        type: 'enum ("blinded_receipt" | "verifiable_open")',
        required: true,
        description: "Controls whether voter identity is decoupled from ballot records.",
      },
      {
        name: "candidates",
        location: "body",
        type: "array<object> (min 2)",
        required: true,
        description: "Candidate entries containing id and display_name.",
      },
    ],
    examples: {
      curl: `curl -X POST https://api.cevo-platform.example/v1/tenants/ten_7f3c91a0/elections \\
  -H "Authorization: Bearer $CEVO_TOKEN" \\
  -H "X-Tenant-ID: ten_7f3c91a0" \\
  -H "Content-Type: application/json" \\
  -d '{
    "title": "Q3 Engineering Standards Committee",
    "opens_at": "2026-07-01T08:00:00Z",
    "closes_at": "2026-07-07T20:00:00Z",
    "anonymity_mode": "blinded_receipt",
    "candidates": [
      { "id": "cand_01", "display_name": "Amaka Okafor" },
      { "id": "cand_02", "display_name": "Daniel Mensah" }
    ]
  }'`,
      typescript: `const tenantId = "ten_7f3c91a0";

const response = await fetch(
  \`https://api.cevo-platform.example/v1/tenants/\${tenantId}/elections\`,
  {
    method: "POST",
    headers: {
      Authorization: \`Bearer \${accessToken}\`,
      "X-Tenant-ID": tenantId,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      title: "Q3 Engineering Standards Committee",
      opens_at: "2026-07-01T08:00:00Z",
      closes_at: "2026-07-07T20:00:00Z",
      anonymity_mode: "blinded_receipt",
      candidates: [
        { id: "cand_01", display_name: "Amaka Okafor" },
        { id: "cand_02", display_name: "Daniel Mensah" },
      ],
    }),
  }
);

const election = await response.json();`,
    },
    responses: [
      {
        status: 201,
        label: "201 Created",
        tone: "ok",
        description: "Election created and immutable audit event recorded.",
        payload: `{
  "election_id": "elc_2026_eng_q3",
  "tenant_id": "ten_7f3c91a0",
  "title": "Q3 Engineering Standards Committee",
  "status": "open",
  "opens_at": "2026-07-01T08:00:00Z",
  "closes_at": "2026-07-07T20:00:00Z",
  "anonymity_mode": "blinded_receipt",
  "audit_event_id": "evt_991a04bc"
}`,
      },
      {
        status: 401,
        label: "401 Unauthorized",
        tone: "danger",
        description: "Bearer token missing, expired, or invalid signature.",
        payload: `{
  "error": {
    "code": "AUTH_INVALID_SIGNATURE",
    "message": "JWT signature could not be verified against active JWKS keys.",
    "correlation_id": "req_01j9f8r5k8m2z"
  }
}`,
      },
      {
        status: 403,
        label: "403 Forbidden",
        tone: "danger",
        description: "Cross-tenant mismatch or missing elections:write scope.",
        payload: `{
  "error": {
    "code": "RBAC_INSUFFICIENT_SCOPE",
    "message": "Required scope 'elections:write' is absent from token claims.",
    "correlation_id": "req_01j9f8r5k8m2z"
  }
}`,
      },
    ],
  },
  {
    id: "cast-ballot",
    method: "POST",
    path: "/v1/tenants/{tenantId}/ballots",
    title: "Cast idempotent ballot",
    summary:
      "Records an atomic vote using a required UUIDv4 Idempotency-Key and blinded voter hash, returning a SHA-256 receipt.",
    scope: "ballots:cast",
    requiredHeaders: [
      "Authorization: Bearer <token>",
      "X-Tenant-ID: <tenantId>",
      "Idempotency-Key: <uuid-v4>",
      "Content-Type: application/json",
    ],
    keyFields: [
      {
        name: "Idempotency-Key",
        location: "header",
        type: "string (UUIDv4)",
        required: true,
        description: "Deduplicates network retries for 24 hours without double-counting.",
      },
      {
        name: "election_id",
        location: "body",
        type: "string",
        required: true,
        description: "Open election identifier within the target tenant.",
      },
      {
        name: "voter_token_hash",
        location: "body",
        type: "string (SHA-256 hex)",
        required: true,
        description: "Blinded eligibility hash proving entitlement without storing voter PII.",
      },
      {
        name: "candidate_id",
        location: "body",
        type: "string",
        required: true,
        description: "Selected candidate identifier configured on the election.",
      },
    ],
    examples: {
      curl: `curl -X POST https://api.cevo-platform.example/v1/tenants/ten_7f3c91a0/ballots \\
  -H "Authorization: Bearer $CEVO_TOKEN" \\
  -H "X-Tenant-ID: ten_7f3c91a0" \\
  -H "Idempotency-Key: f47ac10b-58cc-4372-a567-0e02b2c3d479" \\
  -H "Content-Type: application/json" \\
  -d '{
    "election_id": "elc_2026_eng_q3",
    "voter_token_hash": "8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4",
    "candidate_id": "cand_01"
  }'`,
      typescript: `const tenantId = "ten_7f3c91a0";
const idempotencyKey = crypto.randomUUID();

const response = await fetch(
  \`https://api.cevo-platform.example/v1/tenants/\${tenantId}/ballots\`,
  {
    method: "POST",
    headers: {
      Authorization: \`Bearer \${accessToken}\`,
      "X-Tenant-ID": tenantId,
      "Idempotency-Key": idempotencyKey,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      election_id: "elc_2026_eng_q3",
      voter_token_hash:
        "8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4",
      candidate_id: "cand_01",
    }),
  }
);

const receipt = await response.json();`,
    },
    responses: [
      {
        status: 201,
        label: "201 Created",
        tone: "ok",
        description: "Ballot committed atomically with cryptographic receipt.",
        payload: `{
  "receipt_id": "rcp_82e109ad",
  "election_id": "elc_2026_eng_q3",
  "recorded_at": "2026-07-02T14:22:09Z",
  "receipt_hash": "sha256:3c9909afec25354d551dae21590bb26e38d53f2173b8d3dc3eee4c047e7ab1c1",
  "idempotency_status": "committed"
}`,
      },
      {
        status: 401,
        label: "401 Unauthorized",
        tone: "danger",
        description: "Token expired before submission; refresh and keep Idempotency-Key.",
        payload: `{
  "error": {
    "code": "TOKEN_EXPIRED",
    "message": "Bearer token expired. Refresh token and retry with the same Idempotency-Key.",
    "correlation_id": "req_01j9f8v9k4b2a"
  }
}`,
      },
      {
        status: 403,
        label: "403 Forbidden",
        tone: "danger",
        description: "Missing ballots:cast scope or election window is closed.",
        payload: `{
  "error": {
    "code": "ELECTION_WINDOW_CLOSED",
    "message": "Election elc_2026_eng_q3 is not accepting ballots at 2026-07-08T01:00:00Z.",
    "correlation_id": "req_01j9f8v9k4b2a"
  }
}`,
      },
    ],
  },
];

export const ERROR_CODES: ErrorCodeRow[] = [
  {
    status: "401",
    code: "TOKEN_EXPIRED / AUTH_INVALID_CLIENT",
    cause: "Bearer JWT expired (>900s), rotated JWKS key, clock skew >30s, or invalid client_secret.",
    resolution:
      "Request a fresh token at POST /v1/auth/token, verify NTP sync, and preserve any pending Idempotency-Key.",
    tone: "danger",
  },
  {
    status: "403",
    code: "TENANT_BOUNDARY_MISMATCH / RBAC_INSUFFICIENT_SCOPE",
    cause: "JWT tid claim differs from X-Tenant-ID or {tenantId}, or token lacks the required scope.",
    resolution:
      "Align tenantId across URL, header, and token grant; request only least-privilege scopes per tenant.",
    tone: "danger",
  },
  {
    status: "409",
    code: "DUPLICATE_BALLOT / IDEMPOTENCY_PAYLOAD_MISMATCH",
    cause: "Voter hash already committed in this election, or an existing Idempotency-Key was reused with a different body.",
    resolution:
      "Do not loop-retry HTTP 409. Treat DUPLICATE_BALLOT as already recorded; mint a new UUIDv4 only for a new vote.",
    tone: "warn",
  },
  {
    status: "429",
    code: "RATE_LIMIT_EXCEEDED",
    cause: "Burst traffic exceeded per-tenant quota or workers called POST /v1/auth/token on every request.",
    resolution:
      "Cache tokens until expires_in - 60s, honor the Retry-After response header, and apply exponential backoff with jitter.",
    tone: "warn",
  },
];
