import { projects, siteConfig } from "@/lib/data";
import MobileDisclosure from "./MobileDisclosure";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import {
  ArrowDown,
  ArrowUpRight,
  Check,
  Code,
  Database,
  ExternalLink,
  FileText,
  GitHub,
  Server,
  Terminal,
} from "./icons";

const generatedOutputs = [
  { label: "Next.js app", icon: Code },
  { label: "NestJS API", icon: Server },
  { label: "Prisma schema", icon: Database },
  { label: "Docs portal", icon: FileText },
];

const databases = ["PostgreSQL", "Prisma", "DDL migrations"];

export default function Projects() {
  const featured = projects.find((project) => project.featured);
  const rest = projects.filter((project) => !project.featured);

  return (
    <section id="projects" className="relative py-24 sm:py-28">
      <div className="container-page">
        <SectionHeading eyebrow="Work" title="Projects" />

        {featured ? (
          <Reveal className="mt-12">
            <article className="relative overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.04] via-white/[0.02] to-cyan-400/[0.03] p-6 sm:p-8 lg:p-10">
              <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
              <div className="grid items-center gap-10 lg:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full border border-cyan-400/25 bg-cyan-400/[0.08] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-200">
                      Featured
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-500">
                      {featured.badge}
                    </span>
                  </div>

                  <h3 className="mt-5 text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                    {featured.title}
                  </h3>
                  <p className="mt-1 font-mono text-xs uppercase tracking-[0.18em] text-cyan-300/80">
                    {featured.subtitle}
                  </p>
                  <p className="mt-4 max-w-xl text-sm leading-relaxed text-slate-400">
                    {featured.description}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {featured.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-400"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400/70" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-1.5">
                    {featured.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-[#060a13] p-5 sm:p-6">
                  <div className="pointer-events-none absolute inset-0 bg-grid opacity-60" />
                  <div className="relative">
                    <div className="flex items-center gap-2.5 rounded-xl border border-white/10 bg-white/[0.03] px-3.5 py-2.5">
                      <Terminal className="h-4 w-4 text-cyan-300" />
                      <span className="font-mono text-[11px] text-slate-300">
                        metadata.json
                      </span>
                      <span className="ml-auto rounded-full bg-cyan-400/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-cyan-300">
                        input
                      </span>
                    </div>

                    <div className="flex justify-center py-2.5">
                      <ArrowDown className="h-4 w-4 animate-bounce text-cyan-400/60" />
                    </div>

                    <div className="grid grid-cols-2 gap-2.5">
                      {generatedOutputs.map((output) => {
                        const Icon = output.icon;
                        return (
                          <div
                            key={output.label}
                            className="rounded-xl border border-white/10 bg-white/[0.03] p-3 transition hover:border-cyan-400/30 hover:bg-white/[0.05]"
                          >
                            <Icon className="h-4 w-4 text-indigo-300" />
                            <p className="mt-2 text-xs font-medium text-slate-200">
                              {output.label}
                            </p>
                            <p className="mt-0.5 font-mono text-[9px] uppercase tracking-wider text-emerald-400/80">
                              generated
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="mt-4 flex flex-wrap justify-center gap-1.5 border-t border-white/5 pt-4">
                      {databases.map((database) => (
                        <span
                          key={database}
                          className="rounded-full border border-white/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-wider text-slate-500"
                        >
                          {database}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </article>
          </Reveal>
        ) : null}

        <MobileDisclosure
          label="See more projects"
          lessLabel="Show less projects"
          buttonClassName="mt-4"
        >
          <div className="mt-5 grid gap-4 md:grid-cols-2">
            {rest.map((project, index) => (
              <Reveal key={project.slug} delay={index * 90}>
                <article className="card-hover group flex h-full flex-col rounded-2xl border border-white/10 bg-white/[0.02] p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-cyan-300/80">
                        {project.badge}
                      </span>
                      <h3 className="mt-2 text-lg font-semibold text-white">
                        {project.title}
                      </h3>
                      <p className="mt-0.5 font-mono text-[11px] text-slate-500">
                        {project.subtitle}
                      </p>
                    </div>
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-400 transition group-hover:border-cyan-400/30 group-hover:text-cyan-300">
                      <Code className="h-4 w-4" />
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-slate-400">
                    {project.description}
                  </p>

                  <ul className="mt-4 space-y-2">
                    {project.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="flex items-start gap-2.5 text-[13px] leading-relaxed text-slate-500"
                      >
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-cyan-400/60" />
                        <span>{highlight}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-slate-500"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {project.href ? (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-auto inline-flex items-center gap-1.5 pt-6 text-xs font-medium text-cyan-300 transition hover:text-white"
                    >
                      View on GitHub
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  ) : (
                    <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-xs text-slate-600">
                      Private repository
                    </span>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </MobileDisclosure>

        <Reveal delay={120}>
          <div className="mt-8 flex justify-center">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-5 py-2.5 text-sm text-slate-300 transition hover:border-cyan-400/40 hover:text-white"
            >
              <GitHub className="h-4 w-4" />
              More on GitHub
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
