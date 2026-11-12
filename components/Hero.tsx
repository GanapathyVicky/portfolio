import { siteConfig, stats } from "@/lib/data";
import Reveal from "./Reveal";
import {
  ArrowDown,
  ArrowRight,
  Download,
  Eye,
  GitHub,
  LinkedIn,
  Mail,
} from "./icons";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative flex min-h-[100svh] items-center overflow-hidden pb-16 pt-28"
    >
      <div className="pointer-events-none absolute inset-0 bg-grid opacity-70" />
      <div className="pointer-events-none absolute -left-24 top-24 h-72 w-72 animate-blob rounded-full bg-cyan-500/15 blur-3xl" />
      <div
        className="pointer-events-none absolute -right-16 top-40 h-80 w-80 animate-blob rounded-full bg-indigo-500/15 blur-3xl"
        style={{ animationDelay: "-6s" }}
      />

      <div className="container-page relative">
        <div className="grid items-center gap-14 lg:grid-cols-[1.08fr_0.92fr] lg:gap-12">
          <div>
            <Reveal>
              <span className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/20 bg-emerald-400/[0.06] px-3.5 py-1.5 text-xs font-medium text-emerald-200">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Open to opportunities
              </span>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="mt-6 text-4xl font-semibold leading-[1.05] tracking-tight text-white sm:text-5xl xl:text-6xl">
                Ganapathy
                <br />
                <span className="text-gradient">Sundaram G</span>
              </h1>
            </Reveal>

            <Reveal delay={140}>
              <p className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 font-mono text-xs uppercase tracking-[0.22em] text-cyan-300 sm:text-sm">
                <span>Full Stack Developer</span>
                <span className="h-1 w-1 rounded-full bg-slate-600" />
                <span className="text-slate-400">React JS + Node JS</span>
              </p>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-400 sm:text-lg">
                {siteConfig.tagline}
              </p>
            </Reveal>

            <Reveal delay={200}>
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#projects"
                  className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-indigo-400 px-5 py-3 text-sm font-semibold text-ink shadow-[0_18px_40px_-18px_rgba(34,211,238,0.9)] transition hover:brightness-110"
                >
                  View Projects
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>
                <div
                  role="group"
                  aria-label="Resume actions"
                  className="inline-flex items-center overflow-hidden rounded-full border border-white/15 bg-white/[0.03] text-sm font-medium text-slate-200 transition hover:border-cyan-400/40"
                >
                  <span className="pl-4 pr-2">Resume</span>
                  <a
                    href={siteConfig.resumePdf}
                    download
                    className="flex h-11 w-11 items-center justify-center border-l border-white/10 text-slate-300 transition hover:bg-white/[0.06] hover:text-white"
                    aria-label="Download resume"
                    title="Download resume"
                  >
                    <Download className="h-4 w-4" />
                  </a>
                  <a
                    href={siteConfig.resumePdf}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex h-11 w-11 items-center justify-center border-l border-white/10 text-cyan-200 transition hover:bg-cyan-400/10 hover:text-white"
                    aria-label="View resume in a new tab"
                    title="View resume"
                  >
                    <Eye className="h-4 w-4" />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={260}>
              <div className="mt-7 flex items-center gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-200"
                  aria-label="Email Ganapathy"
                >
                  <Mail className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-200"
                  aria-label="GitHub profile"
                >
                  <GitHub className="h-4 w-4" />
                </a>
                <a
                  href={siteConfig.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 text-slate-400 transition hover:border-cyan-400/40 hover:text-cyan-200"
                  aria-label="LinkedIn profile"
                >
                  <LinkedIn className="h-4 w-4" />
                </a>
                <span className="ml-1 font-mono text-[11px] uppercase tracking-[0.18em] text-slate-600">
                  Tirunelveli, India
                </span>
              </div>
            </Reveal>
          </div>

          <Reveal delay={180} className="relative">
            <div className="absolute -inset-6 rounded-[2rem] bg-gradient-to-tr from-cyan-500/10 via-transparent to-indigo-500/10 blur-2xl" />
            <div className="relative rounded-2xl border border-white/10 bg-[#070b14]/90 shadow-2xl shadow-cyan-500/5 backdrop-blur">
              <div className="flex items-center gap-2 border-b border-white/5 px-4 py-3 sm:px-5">
                <span className="h-2.5 w-2.5 rounded-full bg-rose-400/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-amber-300/80" />
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                <span className="ml-2 font-mono text-[11px] text-slate-500">
                  developer.ts
                </span>
                <span className="ml-auto rounded-full border border-white/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  TypeScript
                </span>
              </div>

              <pre className="overflow-x-auto p-4 font-mono text-[11px] leading-relaxed text-slate-300 sm:p-6 sm:text-[13px]">
                <code>
                  <span className="text-slate-500">
                    {"// currently building with"}
                  </span>
                  {"\n"}
                  <span className="text-slate-500">
                    {"// TypeScript + Prisma"}
                  </span>
                  {"\n"}
                  <span className="text-indigo-300">const</span>{" "}
                  <span className="text-cyan-300">developer</span>{" "}
                  <span className="text-slate-400">=</span>{" "}
                  <span className="text-slate-400">{"{"}</span>
                  {"\n"}
                  {"  "}
                  <span className="text-sky-300">name</span>
                  <span className="text-slate-500">:</span>{" "}
                  <span className="text-emerald-300">
                    {"'Ganapathy Sundaram G'"}
                  </span>
                  <span className="text-slate-500">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-sky-300">role</span>
                  <span className="text-slate-500">:</span>{" "}
                  <span className="text-emerald-300">
                    {"'Full Stack Developer'"}
                  </span>
                  <span className="text-slate-500">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-sky-300">stack</span>
                  <span className="text-slate-500">:</span>{" "}
                  <span className="text-slate-400">[</span>
                  <span className="text-emerald-300">{"'React'"}</span>
                  <span className="text-slate-500">, </span>
                  <span className="text-emerald-300">{"'Next.js'"}</span>
                  <span className="text-slate-500">, </span>
                  <span className="text-emerald-300">{"'NestJS'"}</span>
                  <span className="text-slate-400">]</span>
                  <span className="text-slate-500">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-sky-300">runtime</span>
                  <span className="text-slate-500">:</span>{" "}
                  <span className="text-emerald-300">{"'Node.js'"}</span>
                  <span className="text-slate-500">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-sky-300">database</span>
                  <span className="text-slate-500">:</span>{" "}
                  <span className="text-emerald-300">{"'PostgreSQL'"}</span>
                  <span className="text-slate-500">,</span>
                  {"\n"}
                  {"  "}
                  <span className="text-sky-300">openToWork</span>
                  <span className="text-slate-500">:</span>{" "}
                  <span className="text-amber-300">true</span>
                  <span className="text-slate-500">,</span>
                  {"\n"}
                  <span className="text-slate-400">{"}"}</span>
                  <span className="text-slate-500">;</span>
                </code>
              </pre>

              <div className="flex items-center justify-between border-t border-white/5 px-4 py-3 sm:px-5">
                <span className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-wider text-slate-500">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  compiled successfully
                </span>
                <span className="font-mono text-[10px] text-slate-600">
                  UTF-8
                </span>
              </div>
            </div>
          </Reveal>
        </div>

        <div className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] sm:grid-cols-4">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="bg-ink/60 px-5 py-4 backdrop-blur transition hover:bg-white/[0.03]"
            >
              <p className="font-mono text-sm font-semibold text-cyan-200">
                {stat.value}
              </p>
              <p className="mt-1 text-xs leading-snug text-slate-500">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <a
          href="#about"
          className="mx-auto mt-12 hidden w-fit flex-col items-center gap-2 font-mono text-[10px] uppercase tracking-[0.3em] text-slate-600 transition hover:text-slate-400 md:flex"
        >
          Scroll to explore
          <ArrowDown className="h-4 w-4 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
