"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Moon, Sun, Mail, FileText, ShieldCheck, Wrench, Home } from "lucide-react";
import { useTheme } from "./ThemeProvider";
import { PROFILE } from "@/data/profile";

const NAV_ITEMS = [
  { href: "/", label: "Overview", icon: Home },
  { href: "/implementation", label: "Implementation & Support", icon: Wrench },
  { href: "/docs", label: "API Docs", icon: FileText },
  { href: "/grc", label: "GRC Assurance", icon: ShieldCheck },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { theme, toggleTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col">
      <header
        className="sticky top-0 z-30 border-b backdrop-blur-md"
        style={{
          backgroundColor: "color-mix(in srgb, var(--bg) 88%, transparent)",
          borderColor: "var(--border)",
        }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="text-sm font-semibold tracking-tight shrink-0"
            style={{ color: "var(--ink)" }}
          >
            {PROFILE.name}
          </Link>

          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-1"
          >
            {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
              const active =
                href === "/"
                  ? pathname === "/"
                  : pathname === href || pathname.startsWith(`${href}/`);
              return (
                <Link
                  key={href}
                  href={href}
                  className="btn-press inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium"
                  style={{
                    backgroundColor: active ? "var(--accent-soft)" : "transparent",
                    color: active ? "var(--accent-ink)" : "var(--ink-secondary)",
                  }}
                >
                  <Icon className="w-4 h-4" strokeWidth={1.75} />
                  <span>{label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${PROFILE.email}`}
              className="btn-press hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-sm font-medium border"
              style={{
                borderColor: "var(--border)",
                color: "var(--ink)",
                backgroundColor: "var(--surface)",
              }}
            >
              <Mail className="w-4 h-4" strokeWidth={1.75} />
              <span>Contact</span>
            </a>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === "light" ? "Switch to dark theme" : "Switch to light theme"}
              className="btn-press inline-flex items-center justify-center w-9 h-9 rounded-lg border cursor-pointer"
              style={{
                borderColor: "var(--border)",
                backgroundColor: "var(--surface)",
                color: "var(--ink-secondary)",
              }}
            >
              {theme === "light" ? (
                <Moon className="w-4 h-4" strokeWidth={1.75} />
              ) : (
                <Sun className="w-4 h-4" strokeWidth={1.75} />
              )}
            </button>
          </div>
        </div>

        <nav
          aria-label="Mobile navigation"
          className="md:hidden border-t overflow-x-auto px-4 py-2 flex items-center gap-1.5"
          style={{ borderColor: "var(--border)" }}
        >
          {NAV_ITEMS.map(({ href, label, icon: Icon }) => {
            const active =
              href === "/"
                ? pathname === "/"
                : pathname === href || pathname.startsWith(`${href}/`);
            return (
              <Link
                key={href}
                href={href}
                className="btn-press inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-medium whitespace-nowrap"
                style={{
                  backgroundColor: active ? "var(--accent-soft)" : "transparent",
                  color: active ? "var(--accent-ink)" : "var(--ink-secondary)",
                }}
              >
                <Icon className="w-3.5 h-3.5" strokeWidth={1.75} />
                <span>{label}</span>
              </Link>
            );
          })}
        </nav>
      </header>

      <main className="flex-1 mx-auto w-full max-w-6xl px-4 sm:px-6 py-10 sm:py-12">
        {children}
      </main>

      <footer
        className="border-t mt-12"
        style={{ borderColor: "var(--border)" }}
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 py-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-sm">
          <div>
            <p className="font-medium" style={{ color: "var(--ink)" }}>
              {PROFILE.name}
            </p>
            <p style={{ color: "var(--ink-muted)" }}>
              {PROFILE.location} · {PROFILE.timezone} · Available for global remote roles
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-4" style={{ color: "var(--ink-secondary)" }}>
            <a href={`mailto:${PROFILE.email}`} className="hover:underline">
              {PROFILE.email}
            </a>
            <Link href="/llms.txt" className="font-mono text-xs hover:underline">
              /llms.txt
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
