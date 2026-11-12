import Link from "next/link";
import { navLinks, siteConfig } from "@/lib/data";
import { GitHub, LinkedIn, Mail } from "./icons";

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-ink/60">
      <div className="container-page py-10">
        <div className="flex flex-col gap-8 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Link href="/#home" className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-cyan-400/30 bg-gradient-to-br from-cyan-400/20 to-indigo-500/20 font-mono text-sm font-bold text-cyan-200">
                {siteConfig.initials}
              </span>
              <span className="text-sm font-semibold text-white">
                {siteConfig.name}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm text-slate-500">
              Full Stack Developer building production-grade web platforms with
              React, Next.js, NestJS, and Prisma.
            </p>
          </div>

          <nav
            className="flex flex-wrap gap-x-5 gap-y-2"
            aria-label="Footer navigation"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-slate-500 transition hover:text-slate-200"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href={`mailto:${siteConfig.email}`}
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-200"
              aria-label="Email Ganapathy"
            >
              <Mail className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-200"
              aria-label="GitHub profile"
            >
              <GitHub className="h-4 w-4" />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-200"
              aria-label="LinkedIn profile"
            >
              <LinkedIn className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-2 border-t border-white/5 pt-6 text-xs text-slate-600 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; {new Date().getFullYear()} {siteConfig.name}. All rights
            reserved.
          </p>
          <p className="font-mono">
            Built with Next.js &amp; Tailwind CSS · Deployed on Vercel
          </p>
        </div>
      </div>
    </footer>
  );
}
