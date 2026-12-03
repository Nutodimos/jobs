"use client";

import React, { useEffect, useRef, useState } from "react";
import { ArrowRight, Check, Copy, MessageSquare, PlayCircle, Send, Terminal } from "lucide-react";
import {
  CASE_STUDIES,
  HTTP_ERROR_GUIDE,
  LOOM_WALKTHROUGH,
  ONBOARDING_KICKOFF_STEPS,
  formatEngineeringNoteForCopy,
  type CaseTone,
} from "@/data/implementation";

function getToneStyles(tone: CaseTone): { backgroundColor: string; color: string } {
  if (tone === "danger") return { backgroundColor: "var(--status-danger-bg)", color: "var(--status-danger-ink)" };
  if (tone === "warn") return { backgroundColor: "var(--status-warn-bg)", color: "var(--status-warn-ink)" };
  if (tone === "ok") return { backgroundColor: "var(--status-ok-bg)", color: "var(--status-ok-ink)" };
  return { backgroundColor: "var(--accent-soft)", color: "var(--accent-ink)" };
}

export default function ImplementationPage() {
  const [selectedId, setSelectedId] = useState<string>(CASE_STUDIES[0].id);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const activeCase = CASE_STUDIES.find((c) => c.id === selectedId) ?? CASE_STUDIES[0];
  const isCopied = copiedId === activeCase.id;

  const handleCopyNote = async () => {
    try {
      await navigator.clipboard.writeText(formatEngineeringNoteForCopy(activeCase));
      setCopiedId(activeCase.id);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => {
        setCopiedId((prev) => (prev === activeCase.id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API unavailable in non-secure contexts
    }
  };

  return (
    <div className="space-y-12">
      {/* Header */}
      <header className="space-y-3 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight" style={{ color: "var(--ink)" }}>
          SaaS implementation and L2 technical support
        </h1>
        <p className="text-base sm:text-lg leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
          Written support case studies, HTTP troubleshooting reference, and a client onboarding kickoff flow
          grounded in multi-tenant APIs, webhook integrations, and endpoint security.
        </p>
      </header>

      {/* 1. Five Written Support & Implementation Case Studies */}
      <section aria-labelledby="case-studies-heading" className="space-y-5">
        <div className="space-y-1">
          <h2 id="case-studies-heading" className="text-xl font-semibold tracking-tight" style={{ color: "var(--ink)" }}>
            Support and implementation case studies
          </h2>
          <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
            Customer messages paired with plain-English replies and structured engineering notes.
          </p>
        </div>

        <div role="tablist" aria-label="Support case studies" className="flex flex-wrap gap-2">
          {CASE_STUDIES.map((item) => {
            const active = item.id === activeCase.id;
            return (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedId(item.id)}
                className="btn-press inline-flex items-center gap-2 px-3.5 py-2 rounded-lg text-sm font-medium border cursor-pointer"
                style={{
                  backgroundColor: active ? "var(--accent-soft)" : "var(--surface)",
                  borderColor: active ? "var(--accent)" : "var(--border)",
                  color: active ? "var(--accent-ink)" : "var(--ink-secondary)",
                }}
              >
                <span className="font-mono text-xs tabular-nums opacity-80">{item.number}</span>
                <span>{item.shortLabel}</span>
              </button>
            );
          })}
        </div>

        <article className="surface-card overflow-hidden">
          <div className="px-6 py-5 border-b space-y-1" style={{ borderColor: "var(--border)" }}>
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="text-xs font-mono tabular-nums px-2 py-0.5 rounded-md font-medium"
                style={getToneStyles(activeCase.tone)}
              >
                {activeCase.signal}
              </span>
              <span className="text-xs font-medium" style={{ color: "var(--ink-muted)" }}>
                {activeCase.context}
              </span>
            </div>
            <h3 className="text-lg font-semibold tracking-tight" style={{ color: "var(--ink)" }}>
              {activeCase.title}
            </h3>
          </div>

          <div className="p-6 space-y-6">
            {/* Customer Message */}
            <div
              className="rounded-lg p-4 border space-y-2"
              style={{ backgroundColor: "var(--surface-subtle)", borderColor: "var(--border)" }}
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "var(--ink)" }}>
                  <MessageSquare className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>Customer message</span>
                </span>
                <span className="text-xs" style={{ color: "var(--ink-muted)" }}>
                  {activeCase.customerMessage.sender}
                </span>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>
                {activeCase.customerMessage.body}
              </p>
            </div>

            {/* Customer Reply */}
            <div className="space-y-2.5">
              <div className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "var(--accent-ink)" }}>
                <Send className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>Customer reply</span>
              </div>
              <div className="space-y-2.5 text-sm leading-relaxed max-w-3xl" style={{ color: "var(--ink)" }}>
                {activeCase.customerReply.paragraphs.map((paragraph, idx) => (
                  <p key={idx}>{paragraph}</p>
                ))}
              </div>
            </div>

            {/* Internal Engineering Escalation / Resolution Note */}
            <div className="rounded-lg border overflow-hidden" style={{ borderColor: "var(--border)" }}>
              <div
                className="px-4 py-3 border-b flex items-center justify-between gap-3"
                style={{ backgroundColor: "var(--surface-subtle)", borderColor: "var(--border)" }}
              >
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold" style={{ color: "var(--ink)" }}>
                  <Terminal className="w-3.5 h-3.5" strokeWidth={1.75} />
                  <span>{activeCase.engineeringNote.label}</span>
                </span>
                <button
                  type="button"
                  onClick={handleCopyNote}
                  className="btn-press inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border cursor-pointer"
                  style={{
                    backgroundColor: "var(--surface)",
                    borderColor: "var(--border)",
                    color: isCopied ? "var(--status-ok-ink)" : "var(--ink-secondary)",
                  }}
                >
                  {isCopied ? <Check className="w-3.5 h-3.5" strokeWidth={1.75} /> : <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />}
                  <span>{isCopied ? "Copied" : "Copy note"}</span>
                </button>
              </div>

              <div className="p-4 space-y-3 text-sm" style={{ backgroundColor: "var(--code-bg)", color: "var(--code-ink)" }}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  <div>
                    <div className="text-xs font-medium mb-0.5" style={{ color: "var(--ink-muted)" }}>HTTP status / signal</div>
                    <p className="font-mono text-xs leading-relaxed">{activeCase.engineeringNote.signal}</p>
                  </div>
                  <div>
                    <div className="text-xs font-medium mb-0.5" style={{ color: "var(--ink-muted)" }}>Tenant impact</div>
                    <p className="text-xs leading-relaxed">{activeCase.engineeringNote.tenantImpact}</p>
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium mb-1" style={{ color: "var(--ink-muted)" }}>Repro steps</div>
                  <ol className="space-y-1 text-xs leading-relaxed list-decimal list-inside font-mono">
                    {activeCase.engineeringNote.reproSteps.map((step, i) => (
                      <li key={i}>{step}</li>
                    ))}
                  </ol>
                </div>

                <div className="pt-2 border-t grid grid-cols-1 md:grid-cols-2 gap-3 text-xs" style={{ borderColor: "var(--border)" }}>
                  <div>
                    <span className="font-semibold">Workaround: </span>
                    <span style={{ color: "var(--ink-secondary)" }}>{activeCase.engineeringNote.workaround}</span>
                  </div>
                  <div>
                    <span className="font-semibold">Resolution: </span>
                    <span style={{ color: "var(--ink-secondary)" }}>{activeCase.engineeringNote.resolution}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </article>
      </section>

      {/* 2. Help Center Troubleshooting Guide */}
      <section aria-labelledby="http-guide-heading" className="space-y-4">
        <div className="space-y-1 max-w-3xl">
          <h2 id="http-guide-heading" className="text-xl font-semibold tracking-tight" style={{ color: "var(--ink)" }}>
            {HTTP_ERROR_GUIDE.title}
          </h2>
          <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>{HTTP_ERROR_GUIDE.intro}</p>
        </div>

        <div className="surface-card overflow-x-auto">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr
                className="border-b text-xs font-semibold"
                style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-subtle)", color: "var(--ink-secondary)" }}
              >
                <th className="py-3 px-4 whitespace-nowrap">Status</th>
                <th className="py-3 px-4">Meaning</th>
                <th className="py-3 px-4">Common cause</th>
                <th className="py-3 px-4">First action</th>
              </tr>
            </thead>
            <tbody>
              {HTTP_ERROR_GUIDE.rows.map((row, index) => (
                <tr key={row.status} className={index < HTTP_ERROR_GUIDE.rows.length - 1 ? "border-b" : ""} style={{ borderColor: "var(--border)" }}>
                  <td className="py-3.5 px-4 align-top whitespace-nowrap">
                    <span className="font-mono tabular-nums text-xs font-medium px-2 py-1 rounded-md inline-block" style={getToneStyles(row.tone)}>
                      {row.status}
                    </span>
                  </td>
                  <td className="py-3.5 px-4 align-top leading-relaxed" style={{ color: "var(--ink)" }}>{row.meaning}</td>
                  <td className="py-3.5 px-4 align-top leading-relaxed" style={{ color: "var(--ink-secondary)" }}>{row.commonCause}</td>
                  <td className="py-3.5 px-4 align-top leading-relaxed" style={{ color: "var(--ink-secondary)" }}>{row.firstAction}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* 3. 5-Step Client Onboarding Kickoff Strip */}
      <section aria-labelledby="onboarding-heading" className="space-y-4">
        <div className="space-y-1">
          <h2 id="onboarding-heading" className="text-xl font-semibold tracking-tight" style={{ color: "var(--ink)" }}>
            Client onboarding kickoff flow
          </h2>
          <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
            Five structured checkpoints from initial kickoff call to production handoff.
          </p>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {ONBOARDING_KICKOFF_STEPS.map((stage, idx) => (
            <li key={stage.step} className="surface-card p-4 flex flex-col justify-between gap-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className="font-mono tabular-nums text-xs font-semibold px-2 py-0.5 rounded"
                    style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent-ink)" }}
                  >
                    0{stage.step}
                  </span>
                  {idx < ONBOARDING_KICKOFF_STEPS.length - 1 && (
                    <ArrowRight className="hidden lg:block w-3.5 h-3.5" strokeWidth={1.75} style={{ color: "var(--ink-muted)" }} aria-hidden="true" />
                  )}
                </div>
                <h3 className="text-sm font-semibold tracking-tight" style={{ color: "var(--ink)" }}>{stage.title}</h3>
                <p className="text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>{stage.outcome}</p>
              </div>
              <p className="text-xs pt-2 border-t" style={{ borderColor: "var(--border)", color: "var(--ink-muted)" }}>
                {stage.owner}
              </p>
            </li>
          ))}
        </ol>
      </section>

      {/* 4. 3-Minute Loom Walkthrough Card */}
      <section aria-labelledby="walkthrough-heading">
        <div className="surface-card p-6 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <span
              className="inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-0.5 rounded-md"
              style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent-ink)" }}
            >
              <PlayCircle className="w-3.5 h-3.5" strokeWidth={1.75} />
              <span className="tabular-nums">{LOOM_WALKTHROUGH.duration} walkthrough</span>
            </span>

            <h2 id="walkthrough-heading" className="text-xl font-semibold tracking-tight" style={{ color: "var(--ink)" }}>
              {LOOM_WALKTHROUGH.title}
            </h2>
            <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>{LOOM_WALKTHROUGH.summary}</p>

            <ul className="space-y-1.5 pt-1">
              {LOOM_WALKTHROUGH.chapters.map((chapter) => (
                <li key={chapter} className="text-xs font-mono tabular-nums" style={{ color: "var(--ink-muted)" }}>
                  {chapter}
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-5">
            {LOOM_WALKTHROUGH.embedUrl ? (
              <div className="aspect-video w-full rounded-lg overflow-hidden border" style={{ borderColor: "var(--border)" }}>
                <iframe src={LOOM_WALKTHROUGH.embedUrl} title={LOOM_WALKTHROUGH.title} className="w-full h-full" allowFullScreen />
              </div>
            ) : (
              <div
                className="aspect-video w-full rounded-lg border border-dashed flex flex-col items-center justify-center p-6 text-center gap-2"
                style={{ backgroundColor: "var(--surface-subtle)", borderColor: "var(--border-strong)" }}
              >
                <PlayCircle className="w-8 h-8" strokeWidth={1.5} style={{ color: "var(--accent-ink)" }} />
                <p className="text-sm font-medium" style={{ color: "var(--ink)" }}>Help Scout sandbox recording slot</p>
                <p className="text-xs max-w-xs" style={{ color: "var(--ink-muted)" }}>
                  Ready for the 3-minute Loom embed URL once recorded.
                </p>
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
