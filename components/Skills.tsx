import type { ComponentType, SVGProps } from "react";
import { skillGroups } from "@/lib/data";
import MobileDisclosure from "./MobileDisclosure";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { Code, Database, Server, Shield, Wrench } from "./icons";

const iconMap: Record<
  (typeof skillGroups)[number]["icon"],
  ComponentType<SVGProps<SVGSVGElement>>
> = {
  code: Code,
  server: Server,
  database: Database,
  shield: Shield,
  wrench: Wrench,
};

const previewCount = 3;

function SkillGroupCard({
  group,
  index,
}: {
  group: (typeof skillGroups)[number];
  index: number;
}) {
  const Icon = iconMap[group.icon];

  return (
    <Reveal delay={index * 70}>
      <div className="card-hover group relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-cyan-400/50 to-transparent opacity-0 transition group-hover:opacity-100" />
        <div className="flex items-start justify-between">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-cyan-400/10 to-indigo-500/10 text-cyan-300">
            <Icon className="h-5 w-5" />
          </div>
          <span className="font-mono text-[10px] text-slate-600">
            0{index + 1}
          </span>
        </div>
        <h3 className="mt-5 text-base font-semibold text-white">
          {group.title}
        </h3>
        <p className="mt-1.5 text-sm leading-relaxed text-slate-500">
          {group.description}
        </p>
        <div className="mt-5 flex flex-wrap gap-1.5">
          {group.skills.map((skill) => (
            <span
              key={skill}
              className="rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1 font-mono text-[11px] text-slate-400 transition group-hover:border-cyan-400/15 group-hover:text-slate-300"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>
    </Reveal>
  );
}

export default function Skills() {
  const previewGroups = skillGroups.slice(0, previewCount);
  const moreGroups = skillGroups.slice(previewCount);

  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Skills"
          title="A practical, production-first toolkit."
          description="Technologies I use to design, build, and ship full-stack applications — grouped by where they fit in the delivery chain."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {previewGroups.map((group, index) => (
            <SkillGroupCard key={group.title} group={group} index={index} />
          ))}

          <MobileDisclosure
            display="contents"
            label="See all skills"
            lessLabel="Show less"
            buttonClassName="col-span-full"
          >
            {moreGroups.map((group, index) => (
              <SkillGroupCard
                key={group.title}
                group={group}
                index={previewCount + index}
              />
            ))}

            <Reveal delay={skillGroups.length * 70}>
              <div className="relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-cyan-400/20 bg-gradient-to-br from-cyan-400/[0.08] via-transparent to-indigo-500/[0.08] p-6">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-cyan-300">
                    Currently exploring
                  </span>
                  <h3 className="mt-3 text-base font-semibold text-white">
                    Better systems, not just more tools.
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-400">
                    Deepening event-driven architecture, schema-driven code
                    generation, and performance tuning across the stack.
                  </p>
                </div>
                <a
                  href="#contact"
                  className="mt-5 inline-flex w-fit items-center gap-2 font-mono text-xs text-cyan-200 transition hover:text-white"
                >
                  Let&apos;s talk
                  <span aria-hidden="true">-&gt;</span>
                </a>
              </div>
            </Reveal>
          </MobileDisclosure>
        </div>
      </div>
    </section>
  );
}
