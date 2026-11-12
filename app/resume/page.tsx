import type { Metadata } from "next";
import Link from "next/link";
import PrintButton from "@/components/PrintButton";
import { education, experience, projects, siteConfig, skillGroups } from "@/lib/data";
import { ArrowRight, Download } from "@/components/icons";

export const metadata: Metadata = {
  title: "Resume",
  description:
    "Resume of Ganapathy Sundaram G — Full Stack Developer with 2+ years of experience in React JS, Next.js, NestJS, TypeScript, PostgreSQL, and Prisma ORM.",
  alternates: {
    canonical: "/resume",
  },
};

export default function ResumePage() {
  return (
    <div className="min-h-screen bg-slate-200 py-10 print:bg-white print:py-0">
      <div className="resume-shell mx-auto max-w-4xl px-4 print:max-w-none print:px-0">
        <div className="no-print mb-4 flex items-center justify-between gap-4">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 shadow-sm transition hover:bg-slate-50"
          >
            <ArrowRight className="h-4 w-4 rotate-180" />
            Back to portfolio
          </Link>
          <div className="flex flex-wrap items-center justify-end gap-2">
            <a
              href={siteConfig.resumePdf}
              download
              className="inline-flex items-center gap-2 rounded-full bg-cyan-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-cyan-500"
            >
              <Download className="h-4 w-4" />
              Download PDF
            </a>
            <PrintButton />
          </div>
        </div>

        <article className="resume-card rounded-2xl bg-white p-8 text-slate-800 shadow-xl sm:p-12">
          <header className="border-b border-slate-200 pb-6">
            <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              {siteConfig.name}
            </h1>
            <p className="mt-1 text-base font-medium text-cyan-700">
              {siteConfig.role} | React JS + Node JS
            </p>
            <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs text-slate-600">
              <a href={`mailto:${siteConfig.email}`} className="underline">
                {siteConfig.email}
              </a>
              <span>{siteConfig.phone}</span>
              <a
                href={siteConfig.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="underline"
              >
                linkedin.com/in/ganapathy-sundaram-g
              </a>
              <span>{siteConfig.location}</span>
            </div>
          </header>

          <section className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-900">
              Professional Summary
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              {siteConfig.summary} {siteConfig.summarySecondary}
            </p>
          </section>

          <section className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-900">
              Skills
            </h2>
            <div className="mt-2 space-y-1.5 text-sm leading-relaxed text-slate-700">
              {skillGroups.map((group) => (
                <p key={group.title}>
                  <span className="font-semibold text-slate-900">
                    {group.title}:
                  </span>{" "}
                  {group.skills.join(", ")}
                </p>
              ))}
            </div>
          </section>

          <section className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-900">
              Professional Experience
            </h2>
            {experience.map((job) => (
              <div key={job.company} className="mt-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-sm font-semibold text-slate-900">
                    {job.role} — {job.company}
                  </h3>
                  <span className="text-xs text-slate-600">{job.period}</span>
                </div>
                <p className="text-xs text-slate-500">{job.location}</p>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-slate-700">
                  {job.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          <section className="mt-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-900">
              Projects
            </h2>
            <div className="mt-3 space-y-4">
              {projects.map((project) => (
                <div key={project.slug}>
                  <h3 className="text-sm font-semibold text-slate-900">
                    {project.title}{" "}
                    <span className="font-normal text-slate-600">
                      | {project.tech.join(", ")}
                    </span>
                  </h3>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">
                    {project.description}
                  </p>
                  <ul className="mt-1.5 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-700">
                    {project.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          <section className="mt-6 border-t border-slate-200 pt-5">
            <h2 className="text-xs font-bold uppercase tracking-[0.16em] text-slate-900">
              Education
            </h2>
            <div className="mt-2 space-y-2">
              {education.map((item) => (
                <div
                  key={item.degree}
                  className="flex flex-wrap items-baseline justify-between gap-2"
                >
                  <div>
                    <p className="text-sm font-semibold text-slate-900">
                      {item.degree}
                    </p>
                    <p className="text-sm text-slate-700">{item.school}</p>
                  </div>
                  {item.period ? (
                    <span className="text-xs text-slate-600">
                      {item.period}
                    </span>
                  ) : null}
                </div>
              ))}
            </div>
          </section>
        </article>

        <p className="no-print mt-4 text-center text-xs text-slate-500">
          Tip: download the PDF for a ready-to-send copy, or print for a custom
          export.
        </p>
      </div>
    </div>
  );
}
