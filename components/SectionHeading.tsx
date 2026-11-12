import Reveal from "@/components/Reveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: SectionHeadingProps) {
  const alignment =
    align === "center" ? "items-center text-center mx-auto" : "items-start";

  return (
    <Reveal
      className={`flex max-w-2xl flex-col gap-4 ${alignment}`}
    >
      <div className="flex items-center gap-2.5">
        <span className="h-px w-8 bg-gradient-to-r from-accent to-accent2" />
        <span className="font-mono text-xs uppercase tracking-[0.24em] text-accent">
          {eyebrow}
        </span>
      </div>
      <h2 className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
        {title}
      </h2>
      {description ? (
        <p className="text-base leading-relaxed text-slate-400">{description}</p>
      ) : null}
    </Reveal>
  );
}
