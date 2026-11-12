import { marqueeItems } from "@/lib/data";

export default function Marquee() {
  const items = [...marqueeItems, ...marqueeItems];

  return (
    <section
      aria-label="Technologies I work with"
      className="marquee relative overflow-hidden border-y border-white/5 bg-white/[0.02] py-5"
    >
      <div className="mask-fade-x flex overflow-hidden">
        <div className="marquee-track flex w-max animate-marquee items-center gap-8 pr-8">
          {items.map((item, index) => (
            <div
              key={`${item}-${index}`}
              className="flex items-center gap-8 font-mono text-[11px] uppercase tracking-[0.2em] text-slate-500"
            >
              <span className="whitespace-nowrap">{item}</span>
              <span className="h-1 w-1 rounded-full bg-accent/50" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
