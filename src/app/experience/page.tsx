import type { Metadata } from "next";
import { Briefcase, MapPin, UserCheck } from "lucide-react";
import { EXPERIENCE } from "@/data/experience";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Experience",
  description:
    "Chronological professional experience of Muhammad Salman across academic laboratory instruction, computer vision research, machine learning, and AI engineering.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Experience" }]} />

      <SectionHeading
        eyebrow="Career Timeline"
        title="Professional Experience"
        description="Chronological record of academic teaching, computer vision research, machine learning internships, and AI software engineering."
      />

      <div className="mt-10 space-y-6 border-l-2 border-teal/40 pl-6">
        {EXPERIENCE.map((exp) => (
          <article
            key={exp.id}
            className="relative rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-surface-dark"
          >
            <span
              aria-hidden="true"
              className="absolute -left-[33px] top-7 h-3.5 w-3.5 rounded-full border-2 border-teal bg-white dark:bg-navy-900"
            />

            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-teal">
                <Briefcase className="h-3.5 w-3.5" />
                {exp.period}
              </span>
              {exp.current && <Tag variant="teal">Current Position</Tag>}
            </div>

            <h2 className="mt-2 font-serif text-xl font-bold text-slate-900 dark:text-white">
              {exp.role}
            </h2>
            <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
              {exp.organization}
            </p>

            <div className="mt-2 flex flex-wrap items-center gap-4 text-xs text-slate-500 dark:text-slate-400">
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3.5 w-3.5 text-teal" />
                {exp.location}
              </span>
              {exp.supervisor && (
                <span className="inline-flex items-center gap-1">
                  <UserCheck className="h-3.5 w-3.5 text-teal" />
                  Supervisor: {exp.supervisor}
                </span>
              )}
            </div>

            <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
              {exp.responsibilities.map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  );
}
