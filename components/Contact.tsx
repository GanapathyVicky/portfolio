"use client";

import { useState } from "react";
import { siteConfig } from "@/lib/data";
import Reveal from "./Reveal";
import {
  ArrowUpRight,
  Check,
  Copy,
  GitHub,
  LinkedIn,
  Mail,
  MapPin,
  Phone,
} from "./icons";

export default function Contact() {
  const [copied, setCopied] = useState(false);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${siteConfig.email}`;
    }
  }

  return (
    <section id="contact" className="relative py-24 sm:py-28">
      <div className="container-page">
        <Reveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-cyan-400/[0.07] via-white/[0.02] to-indigo-500/[0.08] p-6 sm:p-10 lg:p-12">
            <div className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-cyan-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-24 -right-10 h-64 w-64 rounded-full bg-indigo-500/10 blur-3xl" />

            <div className="relative grid gap-10 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
              <div>
                <div className="flex items-center gap-2.5">
                  <span className="h-px w-8 bg-gradient-to-r from-accent to-accent2" />
                  <span className="font-mono text-xs uppercase tracking-[0.24em] text-accent">
                    Contact
                  </span>
                </div>
                <h2 className="mt-4 text-3xl font-semibold tracking-tight text-white sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
                  Let&apos;s build something
                  <br />
                  <span className="text-gradient">that ships.</span>
                </h2>
                <p className="mt-5 max-w-md text-base leading-relaxed text-slate-400">
                  I&apos;m open to full-stack engineering roles and interesting
                  backend problems. The fastest way to reach me is email or
                  phone — I usually reply within a day.
                </p>

                <div className="mt-7 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 px-5 py-3 text-sm font-semibold text-ink shadow-[0_18px_40px_-18px_rgba(34,211,238,0.9)] transition hover:brightness-110"
                  >
                    <Mail className="h-4 w-4" />
                    Send an email
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                  <span className="flex items-center gap-2 text-xs text-slate-500">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                    Available for opportunities
                  </span>
                </div>
              </div>

              <div className="glass min-w-0 rounded-2xl p-5 sm:p-6">
                <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-slate-500">
                  Email
                </p>
                <div className="mt-2 flex min-w-0 flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <a
                    href={`mailto:${siteConfig.email}`}
                    className="min-w-0 break-all font-mono text-[11px] leading-relaxed text-cyan-100 transition hover:text-white sm:text-sm"
                  >
                    {siteConfig.email}
                  </a>
                  <button
                    type="button"
                    onClick={copyEmail}
                    className="flex h-9 w-9 shrink-0 items-center justify-center self-end rounded-lg border border-white/10 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-200 sm:self-auto"
                    aria-label={copied ? "Email copied" : "Copy email address"}
                  >
                    {copied ? (
                      <Check className="h-4 w-4 text-emerald-400" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </button>
                </div>

                <div className="mt-5 space-y-1 border-t border-white/5 pt-4">
                  <a
                    href={`tel:${siteConfig.phone.replace(/\s+/g, "")}`}
                    className="group flex min-w-0 items-center gap-3 rounded-xl px-2 py-2.5 transition hover:bg-white/5"
                  >
                    <Phone className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-cyan-300" />
                    <span className="shrink-0 text-sm text-slate-300">
                      Phone
                    </span>
                    <span className="ml-auto truncate font-mono text-[11px] text-slate-500 transition group-hover:text-cyan-200 sm:text-xs">
                      {siteConfig.phone}
                    </span>
                  </a>
                  <a
                    href={siteConfig.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-w-0 items-center gap-3 rounded-xl px-2 py-2.5 transition hover:bg-white/5"
                  >
                    <LinkedIn className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-cyan-300" />
                    <span className="shrink-0 text-sm text-slate-300">
                      LinkedIn
                    </span>
                    <span className="ml-auto hidden truncate font-mono text-[11px] text-slate-600 sm:inline">
                      /in/ganapathy-sundaram-g
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-600 transition group-hover:text-cyan-300" />
                  </a>
                  <a
                    href={siteConfig.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex min-w-0 items-center gap-3 rounded-xl px-2 py-2.5 transition hover:bg-white/5"
                  >
                    <GitHub className="h-4 w-4 shrink-0 text-slate-400 transition group-hover:text-cyan-300" />
                    <span className="shrink-0 text-sm text-slate-300">
                      GitHub
                    </span>
                    <span className="ml-auto hidden truncate font-mono text-[11px] text-slate-600 sm:inline">
                      Code & projects
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-slate-600 transition group-hover:text-cyan-300" />
                  </a>
                  <div className="flex items-center gap-3 px-2 py-2.5">
                    <MapPin className="h-4 w-4 text-slate-400" />
                    <span className="text-sm text-slate-300">
                      {siteConfig.location}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
