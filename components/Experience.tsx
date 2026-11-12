import { experience } from "@/lib/data";
import MobileDisclosure from "./MobileDisclosure";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { Briefcase, Check, MapPin } from "./icons";

function Bullet({ children }: { children: string }) {
  return (
    <li className="flex items-start gap-3 text-sm leading-relaxed text-slate-400">
      <Check className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400/70" />
      <span>{children}</span>
    </li>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've made an impact."
          description="Hands-on engineering across a low-code platform, from metadata-driven code generation to production debugging."
        />

        <div className="mt-12 space-y-6">
          {experience.map((job, index) => (
            <Reveal key={`${job.company}-${index}`}>
              <div className="relative pl-7 sm:pl-10">
                <span className="absolute left-0 top-7 h-[calc(100%-1.75rem)] w-px bg-gradient-to-b from-cyan-400/50 via-white/10 to-transparent" />
                <span className="absolute left-0 top-7 flex h-3 w-3 -translate-x-[5.5px] items-center justify-center">
                  <span className="absolute h-3 w-3 rounded-full bg-cyan-400/20" />
                  <span className="relative h-1.5 w-1.5 rounded-full bg-cyan-300 shadow-[0_0_12px_2px_rgba(34,211,238,0.55)]" />
                </span>

                <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-6 transition hover:border-cyan-400/25 hover:bg-white/[0.03] sm:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div className="flex items-start gap-4">
                      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-indigo-500/10 text-cyan-300">
                        <Briefcase className="h-5 w-5" />
                      </div>
                      <div>
                        <h3 className="text-lg font-semibold text-white">
                          {job.role}
                        </h3>
                        <p className="mt-0.5 text-sm text-cyan-200">
                          {job.company}
                        </p>
                        <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                          <MapPin className="h-3.5 w-3.5" />
                          {job.location}
                        </p>
                      </div>
                    </div>
                    <span className="inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 font-mono text-[11px] text-slate-400">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                      {job.period}
                    </span>
                  </div>

                  <p className="mt-6 text-sm text-slate-400">{job.summary}</p>

                  <ul className="mt-4 space-y-2.5">
                    {job.bullets.slice(0, 3).map((bullet) => (
                      <Bullet key={bullet}>{bullet}</Bullet>
                    ))}
                  </ul>

                  {job.bullets.length > 3 ? (
                    <MobileDisclosure
                      label="Read more experience"
                      lessLabel="Show less"
                      buttonClassName="mt-4"
                    >
                      <ul className="mt-2.5 space-y-2.5">
                        {job.bullets.slice(3).map((bullet) => (
                          <Bullet key={bullet}>{bullet}</Bullet>
                        ))}
                      </ul>
                    </MobileDisclosure>
                  ) : null}

                  <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/5 pt-5">
                    <span className="mr-1 font-mono text-[10px] uppercase tracking-[0.18em] text-slate-600">
                      Stack
                    </span>
                    {job.tech.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-slate-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
