import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  Shield,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { PROFILE, PROJECTS, TIMELINE, TRACKS } from "@/data/profile";

const TRACK_ICONS = {
  "/implementation": Wrench,
  "/docs": FileText,
  "/grc": ShieldCheck,
} as const;

export default function HomePage() {
  return (
    <div className="space-y-16">
      {/* Hero */}
      <section className="space-y-6 max-w-3xl">
        <div
          className="inline-flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm"
          style={{ color: "var(--ink-muted)" }}
        >
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-4 h-4" strokeWidth={1.75} />
            {PROFILE.location}
          </span>
          <span>·</span>
          <span>{PROFILE.timezone}</span>
          <span>·</span>
          <span className="inline-flex items-center gap-1.5" style={{ color: "var(--accent-ink)" }}>
            <Shield className="w-4 h-4" strokeWidth={1.75} />
            {PROFILE.certification}
          </span>
        </div>

        <h1
          className="text-3xl sm:text-4xl font-semibold tracking-tight leading-tight"
          style={{ color: "var(--ink)" }}
        >
          {PROFILE.headline}
        </h1>

        <p
          className="text-base sm:text-lg leading-relaxed"
          style={{ color: "var(--ink-secondary)" }}
        >
          {PROFILE.subheadline}
        </p>

        <div className="flex flex-wrap items-center gap-3 pt-1">
          <a
            href={`mailto:${PROFILE.email}`}
            className="btn-press inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium"
            style={{
              backgroundColor: "var(--accent)",
              color: "#ffffff",
            }}
          >
            <Mail className="w-4 h-4" strokeWidth={1.75} />
            <span>{PROFILE.email}</span>
          </a>
          <Link
            href="/implementation"
            className="btn-press inline-flex items-center gap-2 px-4 py-2.5 rounded-lg text-sm font-medium border"
            style={{
              borderColor: "var(--border)",
              backgroundColor: "var(--surface)",
              color: "var(--ink)",
            }}
          >
            <span>Explore proof of work</span>
            <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
          </Link>
        </div>
      </section>

      {/* Three Track Proof-of-Work Routes */}
      <section aria-labelledby="tracks-heading" className="space-y-5">
        <div className="space-y-1">
          <h2
            id="tracks-heading"
            className="text-xl font-semibold tracking-tight"
            style={{ color: "var(--ink)" }}
          >
            Interactive proof-of-work workspaces
          </h2>
          <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
            Select the workspace that matches the role you are hiring for.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {TRACKS.map((track) => {
            const Icon =
              TRACK_ICONS[track.href as keyof typeof TRACK_ICONS] ?? FileText;
            return (
              <Link
                key={track.href}
                href={track.href}
                className="surface-card card-interactive p-6 flex flex-col justify-between gap-5 group"
              >
                <div className="space-y-3">
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center"
                    style={{
                      backgroundColor: "var(--accent-soft)",
                      color: "var(--accent-ink)",
                    }}
                  >
                    <Icon className="w-4 h-4" strokeWidth={1.75} />
                  </div>
                  <h3
                    className="text-base font-semibold tracking-tight"
                    style={{ color: "var(--ink)" }}
                  >
                    {track.title}
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    {track.summary}
                  </p>
                  <ul className="space-y-1.5 pt-1">
                    {track.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2 text-xs"
                        style={{ color: "var(--ink-muted)" }}
                      >
                        <CheckCircle2
                          className="w-3.5 h-3.5 shrink-0"
                          strokeWidth={1.75}
                          style={{ color: "var(--accent-ink)" }}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div
                  className="inline-flex items-center gap-1.5 text-sm font-medium pt-2 border-t"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--accent-ink)",
                  }}
                >
                  <span>Open workspace</span>
                  <ArrowRight className="w-4 h-4" strokeWidth={1.75} />
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Verified Experience Timeline */}
      <section aria-labelledby="experience-heading" className="space-y-5">
        <div className="space-y-1">
          <h2
            id="experience-heading"
            className="text-xl font-semibold tracking-tight"
            style={{ color: "var(--ink)" }}
          >
            Experience and leadership timeline
          </h2>
          <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
            Continuous operational, security, and systems delivery across banking, engineering leadership, and multi-tenant products.
          </p>
        </div>

        <div className="space-y-4">
          {TIMELINE.map((entry) => (
            <article key={entry.id} className="surface-card p-6 space-y-3">
              <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                <div>
                  <h3
                    className="text-base font-semibold"
                    style={{ color: "var(--ink)" }}
                  >
                    {entry.role}
                  </h3>
                  <p className="text-sm font-medium" style={{ color: "var(--accent-ink)" }}>
                    {entry.organization}
                  </p>
                </div>
                <div
                  className="text-xs sm:text-right tabular-nums"
                  style={{ color: "var(--ink-muted)" }}
                >
                  <p className="font-medium" style={{ color: "var(--ink-secondary)" }}>
                    {entry.period}
                  </p>
                  <p>{entry.location}</p>
                </div>
              </div>

              <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
                {entry.summary}
              </p>

              <ul className="space-y-1.5 pt-1">
                {entry.outcomes.map((outcome) => (
                  <li
                    key={outcome}
                    className="flex items-start gap-2.5 text-sm"
                    style={{ color: "var(--ink-secondary)" }}
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full mt-2 shrink-0"
                      style={{ backgroundColor: "var(--accent)" }}
                    />
                    <span>{outcome}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Independent Systems & Security Projects */}
      <section aria-labelledby="projects-heading" className="space-y-5">
        <div className="space-y-1">
          <h2
            id="projects-heading"
            className="text-xl font-semibold tracking-tight"
            style={{ color: "var(--ink)" }}
          >
            Selected independent systems and security projects
          </h2>
          <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
            Multi-tenant production platforms shipped with role-based access control, audit logging, and operational documentation.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="surface-card p-5 flex flex-col justify-between gap-4"
            >
              <div className="space-y-2.5">
                <div className="flex items-baseline justify-between gap-2">
                  <h3
                    className="text-base font-semibold"
                    style={{ color: "var(--ink)" }}
                  >
                    {project.name}
                  </h3>
                  <span
                    className="text-xs font-mono tabular-nums"
                    style={{ color: "var(--ink-muted)" }}
                  >
                    {project.period}
                  </span>
                </div>
                <p
                  className="text-sm leading-relaxed"
                  style={{ color: "var(--ink-secondary)" }}
                >
                  {project.summary}
                </p>
                <p
                  className="text-xs pt-1"
                  style={{ color: "var(--ink-muted)" }}
                >
                  Security focus: {project.securityNote}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-2 border-t" style={{ borderColor: "var(--border)" }}>
                {project.stack.map((tech) => (
                  <span
                    key={tech}
                    className="px-2 py-0.5 rounded-md text-xs font-mono"
                    style={{
                      backgroundColor: "var(--surface-subtle)",
                      color: "var(--ink-secondary)",
                    }}
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Education & Credentials */}
      <section aria-labelledby="credentials-heading" className="surface-card p-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-start gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
              style={{
                backgroundColor: "var(--surface-subtle)",
                color: "var(--ink-secondary)",
              }}
            >
              <GraduationCap className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <div className="space-y-1">
              <h2
                id="credentials-heading"
                className="text-sm font-semibold"
                style={{ color: "var(--ink)" }}
              >
                Education
              </h2>
              <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
                {PROFILE.degree}
              </p>
            </div>
          </div>

          <div className="flex items-start gap-3">
            <div
              className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0"
              style={{
                backgroundColor: "var(--accent-soft)",
                color: "var(--accent-ink)",
              }}
            >
              <Shield className="w-4 h-4" strokeWidth={1.75} />
            </div>
            <div className="space-y-1">
              <h3
                className="text-sm font-semibold"
                style={{ color: "var(--ink)" }}
              >
                Certification
              </h3>
              <p className="text-sm" style={{ color: "var(--ink-secondary)" }}>
                {PROFILE.certification}: Endpoint protection, Sophos Central administration, and application-control compliance.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
