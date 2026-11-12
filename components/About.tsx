import { focusAreas, siteConfig } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { Database, Layers, MapPin, Terminal } from "./icons";

const principles = [
  {
    number: "01",
    title: "End-to-end ownership",
    description:
      "Database schema, APIs, and UI are one delivery. I like owning the whole path instead of handing work across walls.",
    icon: Layers,
  },
  {
    number: "02",
    title: "Data-first thinking",
    description:
      "Model the data well and the rest gets simpler. Relational modeling, Prisma schemas, and query performance are core to how I build.",
    icon: Database,
  },
  {
    number: "03",
    title: "Production mindset",
    description:
      "Type safety, clean debugging, and predictable releases matter. I optimize for software that keeps working after launch.",
    icon: Terminal,
  },
];

export default function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="container-page grid gap-14 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
        <div>
          <SectionHeading
            eyebrow="About"
            title="From database to UI, I ship the whole thing."
          />
          <Reveal delay={80}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-400">
              <p>{siteConfig.summary}</p>
              <p>{siteConfig.summarySecondary}</p>
            </div>
          </Reveal>

          <Reveal delay={140}>
            <div className="mt-8 flex flex-wrap gap-2">
              {focusAreas.map((area) => (
                <span
                  key={area}
                  className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1.5 text-xs text-slate-300 transition hover:border-cyan-400/30 hover:text-cyan-100"
                >
                  {area}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={200}>
            <div className="mt-8 flex items-center gap-2 text-sm text-slate-500">
              <MapPin className="h-4 w-4 text-cyan-300" />
              {siteConfig.location}
              <span className="mx-1 h-1 w-1 rounded-full bg-slate-700" />
              Open to remote and hybrid roles
            </div>
          </Reveal>
        </div>

        <div className="space-y-3">
          {principles.map((principle, index) => {
            const Icon = principle.icon;
            return (
              <Reveal key={principle.number} delay={index * 90}>
                <div className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-5 transition hover:border-cyan-400/25 hover:bg-white/[0.04] sm:p-6">
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/40 to-transparent opacity-0 transition group-hover:opacity-100" />
                  <div className="flex items-start gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-cyan-400/20 bg-cyan-400/[0.07] text-cyan-300">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <div className="flex items-baseline gap-3">
                        <span className="font-mono text-[10px] text-slate-600">
                          {principle.number}
                        </span>
                        <h3 className="text-sm font-semibold text-white">
                          {principle.title}
                        </h3>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {principle.description}
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
