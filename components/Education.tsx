import { education } from "@/lib/data";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { GraduationCap, MapPin } from "./icons";

export default function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="container-page">
        <SectionHeading
          eyebrow="Education"
          title="Foundations in computer science."
          description="A formal computer science background, applied daily to real production systems."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={item.degree} delay={index * 90}>
              <div className="card-hover relative h-full overflow-hidden rounded-2xl border border-white/10 bg-white/[0.02] p-6 sm:p-7">
                <div className="absolute -right-10 -top-10 h-32 w-32 rounded-full bg-indigo-500/10 blur-2xl" />
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-indigo-400/10 to-cyan-400/10 text-indigo-300">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <h3 className="mt-5 text-base font-semibold text-white">
                  {item.degree}
                </h3>
                <p className="mt-1 text-sm text-cyan-200/90">{item.school}</p>
                <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                  <span className="flex items-center gap-1.5">
                    <MapPin className="h-3.5 w-3.5" />
                    {item.location}
                  </span>
                  {item.period ? (
                    <>
                      <span className="h-1 w-1 rounded-full bg-slate-700" />
                      <span className="font-mono">{item.period}</span>
                    </>
                  ) : null}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
