"use client";

import React, { useEffect, useRef, useState } from "react";
import { Check, Copy, Download, ExternalLink } from "lucide-react";
import {
  API_ENDPOINTS,
  API_METADATA,
  ERROR_CODES,
  QUICKSTART_STEPS,
  type ApiEndpoint,
} from "@/data/docs";

type CodeLang = "curl" | "typescript";

function SectionHeader({ id, title, description }: { id?: string; title: string; description: string }) {
  return (
    <div id={id} className="space-y-1">
      <h2 className="text-xl font-semibold tracking-tight" style={{ color: "var(--ink)" }}>{title}</h2>
      <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>{description}</p>
    </div>
  );
}

function CodeShell({
  copyId,
  code,
  copiedId,
  onCopy,
  headerLeft,
  caption,
}: {
  copyId: string;
  code: string;
  copiedId: string | null;
  onCopy: (id: string, text: string) => void;
  headerLeft: React.ReactNode;
  caption?: string;
}) {
  const isCopied = copiedId === copyId;
  return (
    <div className="rounded-lg border overflow-hidden flex flex-col" style={{ borderColor: "var(--border)", backgroundColor: "var(--code-bg)" }}>
      <div
        className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 border-b"
        style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-subtle)" }}
      >
        {headerLeft}
        <button
          type="button"
          onClick={() => onCopy(copyId, code)}
          className="btn-press inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium border cursor-pointer"
          style={{
            borderColor: "var(--border)",
            backgroundColor: "var(--surface)",
            color: isCopied ? "var(--status-ok-ink)" : "var(--ink-secondary)",
          }}
        >
          {isCopied ? <Check className="w-3.5 h-3.5" strokeWidth={1.75} /> : <Copy className="w-3.5 h-3.5" strokeWidth={1.75} />}
          <span>{isCopied ? "Copied" : "Copy"}</span>
        </button>
      </div>
      {caption && <p className="px-4 pt-3 pb-1 text-xs" style={{ color: "var(--ink-muted)" }}>{caption}</p>}
      <pre className="p-4 text-xs font-mono leading-relaxed overflow-x-auto flex-1" style={{ color: "var(--code-ink)" }}>
        <code>{code}</code>
      </pre>
    </div>
  );
}

function EndpointCard({ endpoint, copiedId, onCopy }: { endpoint: ApiEndpoint; copiedId: string | null; onCopy: (id: string, text: string) => void }) {
  const [lang, setLang] = useState<CodeLang>("curl");
  const [responseIdx, setResponseIdx] = useState<number>(0);
  const activeExample = endpoint.examples[lang];
  const activeResponse = endpoint.responses[responseIdx] ?? endpoint.responses[0];

  return (
    <article className="surface-card p-6 space-y-5">
      <div className="space-y-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold" style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent-ink)" }}>
              {endpoint.method}
            </span>
            <code className="text-sm sm:text-base font-mono font-semibold break-all" style={{ color: "var(--ink)" }}>{endpoint.path}</code>
          </div>
          <span
            className="text-xs font-mono px-2 py-0.5 rounded border"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface-subtle)", color: "var(--ink-secondary)" }}
          >
            Scope: {endpoint.scope}
          </span>
        </div>

        <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>{endpoint.summary}</p>

        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-medium" style={{ color: "var(--ink-muted)" }}>Headers:</span>
          {endpoint.requiredHeaders.map((header) => (
            <code key={header} className="text-xs font-mono px-2 py-0.5 rounded" style={{ backgroundColor: "var(--code-bg)", color: "var(--code-ink)" }}>
              {header}
            </code>
          ))}
        </div>
      </div>

      <div className="space-y-2">
        <h3 className="text-xs font-medium" style={{ color: "var(--ink-muted)" }}>Key fields</h3>
        <div className="overflow-x-auto rounded-lg border" style={{ borderColor: "var(--border)" }}>
          <table className="w-full text-left text-sm border-collapse">
            <thead>
              <tr className="border-b text-xs" style={{ backgroundColor: "var(--surface-subtle)", borderColor: "var(--border)", color: "var(--ink-muted)" }}>
                <th className="py-2 px-3 font-medium">Field</th>
                <th className="py-2 px-3 font-medium">Type</th>
                <th className="py-2 px-3 font-medium">Description</th>
              </tr>
            </thead>
            <tbody>
              {endpoint.keyFields.map((field) => (
                <tr key={field.name} className="border-b last:border-b-0 align-top" style={{ borderColor: "var(--border)" }}>
                  <td className="py-2 px-3 font-mono text-xs whitespace-nowrap">
                    <span style={{ color: "var(--ink)" }}>{field.name}</span>
                    {field.location === "header" && (
                      <span className="ml-1.5 px-1.5 py-0.5 rounded text-[11px]" style={{ backgroundColor: "var(--surface-subtle)", color: "var(--ink-muted)" }}>
                        header
                      </span>
                    )}
                  </td>
                  <td className="py-2 px-3 font-mono text-xs whitespace-nowrap" style={{ color: "var(--ink-secondary)" }}>{field.type}</td>
                  <td className="py-2 px-3 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>{field.description}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <CodeShell
          copyId={`${endpoint.id}-${lang}`}
          code={activeExample}
          copiedId={copiedId}
          onCopy={onCopy}
          headerLeft={
            <div className="inline-flex items-center gap-1" role="tablist" aria-label={`Request language for ${endpoint.path}`}>
              {(["curl", "typescript"] as CodeLang[]).map((option) => {
                const active = lang === option;
                return (
                  <button
                    key={option}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setLang(option)}
                    className="btn-press px-2.5 py-1 rounded text-xs font-mono font-medium cursor-pointer"
                    style={{
                      backgroundColor: active ? "var(--surface)" : "transparent",
                      color: active ? "var(--ink)" : "var(--ink-muted)",
                      border: active ? "1px solid var(--border)" : "1px solid transparent",
                    }}
                  >
                    {option === "curl" ? "curl" : "TypeScript"}
                  </button>
                );
              })}
            </div>
          }
        />

        <CodeShell
          copyId={`${endpoint.id}-res-${activeResponse.status}`}
          code={activeResponse.payload}
          copiedId={copiedId}
          onCopy={onCopy}
          caption={activeResponse.description}
          headerLeft={
            <div className="inline-flex flex-wrap items-center gap-1" role="tablist" aria-label={`Response examples for ${endpoint.path}`}>
              {endpoint.responses.map((res, idx) => {
                const active = idx === responseIdx;
                const badgeStyle =
                  res.tone === "ok"
                    ? { backgroundColor: "var(--status-ok-bg)", color: "var(--status-ok-ink)" }
                    : { backgroundColor: "var(--status-danger-bg)", color: "var(--status-danger-ink)" };
                return (
                  <button
                    key={res.status}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setResponseIdx(idx)}
                    className="btn-press px-2 py-1 rounded text-xs font-mono font-medium tabular-nums cursor-pointer"
                    style={active ? badgeStyle : { backgroundColor: "transparent", color: "var(--ink-muted)" }}
                  >
                    {res.label}
                  </button>
                );
              })}
            </div>
          }
        />
      </div>
    </article>
  );
}

export default function DocsPage() {
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const copyTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
    };
  }, []);

  const handleCopy = async (id: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      if (copyTimerRef.current) clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => {
        setCopiedId((prev) => (prev === id ? null : prev));
      }, 1800);
    } catch {
      // Clipboard write unavailable in non-secure contexts
    }
  };

  return (
    <div className="space-y-12 max-w-4xl">
      <header className="space-y-6 border-b pb-8" style={{ borderColor: "var(--border)" }}>
        <div className="space-y-2">
          <p className="text-xs font-mono" style={{ color: "var(--ink-muted)" }}>{API_METADATA.version}</p>
          <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight" style={{ color: "var(--ink)" }}>
            {API_METADATA.title}
          </h1>
          <p className="text-base leading-relaxed max-w-2xl" style={{ color: "var(--ink-secondary)" }}>
            {API_METADATA.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/artifacts/cevo-openapi-3.1.yaml"
            download="cevo-openapi-3.1.yaml"
            className="btn-press inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium"
            style={{ backgroundColor: "var(--accent)", color: "var(--bg)" }}
          >
            <Download className="w-4 h-4" strokeWidth={1.75} />
            <span>Download OpenAPI 3.1 YAML</span>
          </a>
          <a
            href="/llms.txt"
            className="btn-press inline-flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium border"
            style={{ borderColor: "var(--border)", backgroundColor: "var(--surface)", color: "var(--ink)" }}
          >
            <ExternalLink className="w-4 h-4" strokeWidth={1.75} />
            <span>View /llms.txt</span>
          </a>
        </div>

        <div className="surface-card p-4 grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs" style={{ backgroundColor: "var(--surface-subtle)" }}>
          <div className="space-y-1">
            <span className="font-medium block" style={{ color: "var(--ink-muted)" }}>Base URL</span>
            <code className="font-mono" style={{ color: "var(--ink)" }}>{API_METADATA.baseUrl}</code>
          </div>
          <div className="space-y-1">
            <span className="font-medium block" style={{ color: "var(--ink-muted)" }}>Authentication</span>
            <span style={{ color: "var(--ink)" }}>{API_METADATA.authScheme}</span>
          </div>
          <p className="sm:col-span-2 leading-relaxed" style={{ color: "var(--ink-secondary)" }}>{API_METADATA.tenantRule}</p>
        </div>

        <nav aria-label="Documentation sections" className="flex flex-wrap items-center gap-4 text-sm">
          <a href="#quickstart" className="font-medium hover:underline" style={{ color: "var(--accent-ink)" }}>Quickstart</a>
          <span style={{ color: "var(--border-strong)" }}>·</span>
          <a href="#api-reference" className="font-medium hover:underline" style={{ color: "var(--accent-ink)" }}>API Reference</a>
          <span style={{ color: "var(--border-strong)" }}>·</span>
          <a href="#error-codes" className="font-medium hover:underline" style={{ color: "var(--accent-ink)" }}>Error Codes</a>
        </nav>
      </header>

      <section id="quickstart" className="space-y-6 scroll-mt-24">
        <SectionHeader
          title="5-minute quickstart"
          description="Authenticate a tenant client, open an election window, and cast an idempotent ballot in three requests."
        />
        <ol className="space-y-6">
          {QUICKSTART_STEPS.map((item) => (
            <li key={item.step} className="surface-card p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-3">
                  <span
                    className="w-6 h-6 rounded-full inline-flex items-center justify-center text-xs font-mono font-semibold tabular-nums"
                    style={{ backgroundColor: "var(--accent-soft)", color: "var(--accent-ink)" }}
                  >
                    {item.step}
                  </span>
                  <h3 className="text-base font-semibold" style={{ color: "var(--ink)" }}>{item.title}</h3>
                </div>
                <code className="text-xs font-mono" style={{ color: "var(--ink-muted)" }}>{item.endpointRef}</code>
              </div>
              <p className="text-sm leading-relaxed" style={{ color: "var(--ink-secondary)" }}>{item.summary}</p>
              <CodeShell
                copyId={`qs-${item.step}`}
                code={item.curl}
                copiedId={copiedId}
                onCopy={handleCopy}
                headerLeft={<span className="text-xs font-mono" style={{ color: "var(--ink-muted)" }}>curl</span>}
              />
              <p className="text-xs leading-relaxed" style={{ color: "var(--ink-muted)" }}>{item.expectedNote}</p>
            </li>
          ))}
        </ol>
      </section>

      <section id="api-reference" className="space-y-6 scroll-mt-24">
        <SectionHeader
          title="Core API reference"
          description="Request fields, curl and TypeScript examples, and response payloads for the three core endpoints."
        />
        <div className="space-y-6">
          {API_ENDPOINTS.map((endpoint) => (
            <EndpointCard key={endpoint.id} endpoint={endpoint} copiedId={copiedId} onCopy={handleCopy} />
          ))}
        </div>
      </section>

      <section id="error-codes" className="space-y-6 scroll-mt-24">
        <SectionHeader
          title="Common error codes"
          description="Diagnostic guide and retry contract for authentication, tenant isolation, idempotency, and rate-limit responses."
        />
        <div className="surface-card overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm border-collapse">
              <thead>
                <tr className="border-b text-xs" style={{ backgroundColor: "var(--surface-subtle)", borderColor: "var(--border)", color: "var(--ink-muted)" }}>
                  <th className="py-3 px-4 font-medium">Status</th>
                  <th className="py-3 px-4 font-medium">Error code</th>
                  <th className="py-3 px-4 font-medium">Cause</th>
                  <th className="py-3 px-4 font-medium">Resolution</th>
                </tr>
              </thead>
              <tbody>
                {ERROR_CODES.map((row) => {
                  const statusStyle =
                    row.tone === "warn"
                      ? { backgroundColor: "var(--status-warn-bg)", color: "var(--status-warn-ink)" }
                      : { backgroundColor: "var(--status-danger-bg)", color: "var(--status-danger-ink)" };
                  return (
                    <tr key={row.status} className="border-b last:border-b-0 align-top" style={{ borderColor: "var(--border)" }}>
                      <td className="py-3.5 px-4 whitespace-nowrap">
                        <span className="px-2 py-0.5 rounded text-xs font-mono font-semibold tabular-nums" style={statusStyle}>
                          HTTP {row.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-4 font-mono text-xs" style={{ color: "var(--ink)" }}>{row.code}</td>
                      <td className="py-3.5 px-4 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>{row.cause}</td>
                      <td className="py-3.5 px-4 text-xs leading-relaxed" style={{ color: "var(--ink-secondary)" }}>{row.resolution}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
