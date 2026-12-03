import type { Metadata } from "next";
import {
  ArrowRight,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Info,
  ShieldAlert,
  ShieldCheck,
} from "lucide-react";
import {
  AI_GOVERNANCE_CHECKLIST,
  AWARENESS_KPIS,
  AWARENESS_REMEDIATION_LOOP,
  CORE_RISKS,
  GRC_SCOPE_NOTE,
  SIG_LITE_ANSWERS,
  type RiskRating,
  type SigControlStatus,
} from "@/data/grc";

export const metadata: Metadata = {
  title: "GRC & Security Assurance Pack — Somidotun Aina",
  description:
    "One-page SaaS security assurance pack featuring a 6-risk register, 8-control SIG Lite vendor scorecard, and awareness and AI governance notes with downloadable CSVs.",
};

function getRatingStyles(rating: RiskRating) {
  if (rating === "High") return { backgroundColor: "var(--status-danger-bg)", color: "var(--status-danger-ink)" };
  if (rating === "Medium") return { backgroundColor: "var(--status-warn-bg)", color: "var(--status-warn-ink)" };
  return { backgroundColor: "var(--status-ok-bg)", color: "var(--status-ok-ink)" };
}

function getSigStatusStyles(status: SigControlStatus) {
  if (status === "Implemented") return { backgroundColor: "var(--status-ok-bg)", color: "var(--status-ok-ink)" };
  return { backgroundColor: "var(--status-warn-bg)", color: "var(--status-warn-ink)" };
}

export default function GrcPage() {
  const implementedCount = SIG_LITE_ANSWERS.filter((i) => i.status === "Implemented").length;
  const partialCount = SIG_LITE_ANSWERS.length - implementedCount;

  return (
    <div className="space-y-12">
      {/* Header & Artifact Downloads */}
      <header className="space-y-5 max-w-4xl">
        <div className="space-y-2.5">
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight text-[var(--ink)]">
            Security Assurance Pack
          </h1>
          <p className="text-base leading-relaxed max-w-3xl text-[var(--ink-secondary)]">
            Concise SaaS risk register, SIG Lite vendor security responses, and workforce
            awareness and AI governance controls ready for procurement and audit review.
          </p>
        </div>

        <div className="flex items-start gap-3 rounded-xl border px-4 py-3 text-sm bg-[var(--surface-subtle)] border-[var(--border)] text-[var(--ink-secondary)]">
          <Info className="w-4 h-4 shrink-0 mt-0.5 text-[var(--accent-ink)]" strokeWidth={1.75} />
          <p>{GRC_SCOPE_NOTE}</p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href="/artifacts/saas-risk-register.csv"
            download="saas-risk-register.csv"
            className="btn-press inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium bg-[var(--accent)] text-[var(--bg)] hover:bg-[var(--accent-hover)]"
          >
            <Download className="w-4 h-4" strokeWidth={1.75} />
            <span>Download Risk Register (.csv)</span>
          </a>

          <a
            href="/artifacts/sig-lite-vendor-scorecard.csv"
            download="sig-lite-vendor-scorecard.csv"
            className="btn-press inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border bg-[var(--surface)] border-[var(--border-strong)] text-[var(--ink)]"
          >
            <FileSpreadsheet className="w-4 h-4" strokeWidth={1.75} />
            <span>Download SIG Lite Scorecard (.csv)</span>
          </a>
        </div>
      </header>

      {/* Section 1: Six Core SaaS & Endpoint Risks */}
      <section aria-labelledby="risks-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <h2 id="risks-heading" className="text-xl font-semibold tracking-tight text-[var(--ink)]">
              1. Six core SaaS and endpoint risks
            </h2>
            <p className="text-sm text-[var(--ink-secondary)]">
              Inherent and residual ratings scored on a 1–25 likelihood-impact scale with primary
              controls and framework mappings.
            </p>
          </div>
          <span className="text-xs font-mono tabular-nums text-[var(--ink-muted)]">
            6 scenarios · ISO 27001:2022 &amp; NIST CSF 2.0
          </span>
        </div>

        <div className="surface-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse min-w-[780px]">
              <thead>
                <tr className="border-b text-xs font-medium bg-[var(--surface-subtle)] border-[var(--border)] text-[var(--ink-muted)]">
                  <th className="py-3 px-4 w-[28%]">Risk</th>
                  <th className="py-3 px-4 w-[18%]">Inherent → Residual</th>
                  <th className="py-3 px-4 w-[34%]">Primary Control</th>
                  <th className="py-3 px-4 w-[20%]">Framework Mapping</th>
                </tr>
              </thead>
              <tbody>
                {CORE_RISKS.map((row, index) => (
                  <tr
                    key={row.id}
                    className={
                      index < CORE_RISKS.length - 1 ? "border-b border-[var(--border)]" : undefined
                    }
                  >
                    <td className="py-4 px-4 align-top space-y-1">
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-mono tabular-nums text-[var(--ink-muted)]">{row.id}</span>
                        <span className="text-sm font-semibold leading-snug text-[var(--ink)]">{row.risk}</span>
                      </div>
                      <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">{row.summary}</p>
                    </td>

                    <td className="py-4 px-4 align-top">
                      <div className="flex flex-wrap items-center gap-1.5 tabular-nums">
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium" style={getRatingStyles(row.inherentRating)}>
                          {row.inherentRating} ({row.inherentScore})
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 shrink-0 text-[var(--ink-muted)]" strokeWidth={1.75} />
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md text-xs font-medium" style={getRatingStyles(row.residualRating)}>
                          {row.residualRating} ({row.residualScore})
                        </span>
                      </div>
                      <p className="text-xs mt-1.5 text-[var(--ink-muted)]">{row.status}</p>
                    </td>

                    <td className="py-4 px-4 align-top space-y-1">
                      <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">{row.primaryControl}</p>
                      <p className="text-xs text-[var(--ink-muted)]">Owner: {row.owner}</p>
                    </td>

                    <td className="py-4 px-4 align-top space-y-1.5 text-xs">
                      <div>
                        <span className="block font-medium text-[var(--ink-muted)]">ISO 27001:2022</span>
                        <span className="font-mono text-[var(--ink)]">{row.iso27001}</span>
                      </div>
                      <div>
                        <span className="block font-medium text-[var(--ink-muted)]">NIST CSF 2.0</span>
                        <span className="font-mono text-[var(--ink)]">{row.nistCsf}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Section 2: Eight Core Vendor Security Answers (SIG Lite Format) */}
      <section aria-labelledby="sig-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div className="space-y-1">
            <h2 id="sig-heading" className="text-xl font-semibold tracking-tight text-[var(--ink)]">
              2. Eight core vendor security answers (SIG Lite)
            </h2>
            <p className="text-sm text-[var(--ink-secondary)]">
              Standardized due-diligence responses with honest maturity status and documented
              compensating controls.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs font-medium tabular-nums">
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md"
              style={{ backgroundColor: "var(--status-ok-bg)", color: "var(--status-ok-ink)" }}
            >
              <CheckCircle2 className="w-3.5 h-3.5" strokeWidth={1.75} />
              {implementedCount} Implemented
            </span>
            <span
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md"
              style={{ backgroundColor: "var(--status-warn-bg)", color: "var(--status-warn-ink)" }}
            >
              <ShieldAlert className="w-3.5 h-3.5" strokeWidth={1.75} />
              {partialCount} Partial (Compensating Control)
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {SIG_LITE_ANSWERS.map((item) => (
            <article key={item.id} className="surface-card p-5 flex flex-col justify-between gap-3.5">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-mono tabular-nums text-[var(--ink-muted)]">
                      {item.id}
                    </span>
                    <h3 className="text-base font-semibold tracking-tight text-[var(--ink)]">
                      {item.topic}
                    </h3>
                  </div>

                  <span
                    className="inline-flex items-center px-2.5 py-0.5 rounded-md text-xs font-medium"
                    style={getSigStatusStyles(item.status)}
                  >
                    {item.status}
                  </span>
                </div>

                <p className="text-sm font-medium leading-snug text-[var(--ink)]">{item.question}</p>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">{item.answer}</p>

                {item.compensatingControl && (
                  <div
                    className="rounded-lg border px-3 py-2.5 text-xs leading-relaxed border-[var(--border)]"
                    style={{
                      backgroundColor: "var(--status-warn-bg)",
                      color: "var(--status-warn-ink)",
                    }}
                  >
                    {item.compensatingControl}
                  </div>
                )}
              </div>

              <div className="pt-2.5 border-t text-xs font-mono border-[var(--border)] text-[var(--ink-muted)]">
                Evidence: {item.evidenceRef}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Section 3: Concise Security Awareness & AI Governance Note */}
      <section aria-labelledby="awareness-ai-heading" className="space-y-4">
        <div className="space-y-1">
          <h2 id="awareness-ai-heading" className="text-xl font-semibold tracking-tight text-[var(--ink)]">
            3. Security awareness and AI governance note
          </h2>
          <p className="text-sm text-[var(--ink-secondary)]">
            Human-layer phishing defense metrics paired with practical guardrails for internal AI
            usage.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <article className="surface-card p-6 space-y-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 shrink-0 text-[var(--accent-ink)]" strokeWidth={1.75} />
                <h3 className="text-base font-semibold tracking-tight text-[var(--ink)]">
                  Anti-phishing awareness KPIs and remediation loop
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                Measured behavioral targets combined with fast, non-punitive coaching and
                hardware-key escalation.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5">
              {AWARENESS_KPIS.map((kpi) => (
                <div
                  key={kpi.label}
                  className="rounded-lg border p-3 bg-[var(--surface-subtle)] border-[var(--border)]"
                >
                  <p className="text-base sm:text-lg font-semibold tabular-nums text-[var(--ink)]">
                    {kpi.target}
                  </p>
                  <p className="text-xs leading-snug mt-0.5 text-[var(--ink-muted)]">{kpi.label}</p>
                </div>
              ))}
            </div>

            <ul className="space-y-2.5">
              {AWARENESS_REMEDIATION_LOOP.map((step, index) => (
                <li
                  key={index}
                  className="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
                >
                  <span className="w-5 h-5 rounded-md flex items-center justify-center text-xs font-mono font-medium shrink-0 mt-0.5 tabular-nums bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                    {index + 1}
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>
          </article>

          <article className="surface-card p-6 space-y-5">
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0 text-[var(--accent-ink)]" strokeWidth={1.75} />
                <h3 className="text-base font-semibold tracking-tight text-[var(--ink)]">
                  AI tool governance checklist (NIST AI RMF)
                </h3>
              </div>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                Core operational controls keeping tenant data and source secrets out of unvetted AI
                models.
              </p>
            </div>

            <div className="space-y-3">
              {AI_GOVERNANCE_CHECKLIST.map((item) => (
                <div
                  key={item.nistFunction}
                  className="rounded-lg border p-3.5 space-y-1 bg-[var(--surface-subtle)] border-[var(--border)]"
                >
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded text-xs font-mono font-medium bg-[var(--accent-soft)] text-[var(--accent-ink)]">
                      {item.nistFunction}
                    </span>
                    <span className="text-sm font-semibold text-[var(--ink)]">{item.control}</span>
                  </div>
                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {item.requirement}
                  </p>
                </div>
              ))}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
