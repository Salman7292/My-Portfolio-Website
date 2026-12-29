import type { Metadata } from "next";
import Link from "next/link";
import {
  ArrowRight,
  Compass,
  Cpu,
  Database,
  Eye,
  GitBranch,
  HeartPulse,
  Network,
  Scan,
  ShieldCheck,
} from "lucide-react";
import {
  COLLABORATION_INTERESTS,
  FUTURE_RESEARCH_DIRECTIONS,
  RESEARCH_AREAS,
  RESEARCH_METHODOLOGIES,
  RESEARCH_OVERVIEW,
} from "@/data/research";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Research",
  description:
    "Research areas, methodological expertise, and future research directions of Muhammad Salman in Explainable AI, Trustworthy AI, Medical Imaging, Causal Reasoning, and Agentic AI.",
  path: "/research",
});

const ICON_MAP: Record<string, React.ComponentType<{ className?: string }>> = {
  Eye,
  ShieldCheck,
  GitBranch,
  HeartPulse,
  Cpu,
  Network,
  Database,
  Scan,
};

export default function ResearchPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Research" }]} />

      <SectionHeading
        eyebrow="Research Agenda"
        title="Research Interests & Methodologies"
      />

      <div className="mt-6 max-w-4xl space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
        {RESEARCH_OVERVIEW.map((paragraph, idx) => (
          <p key={idx}>{paragraph}</p>
        ))}
      </div>

      {/* 8 Research Areas */}
      <section className="mt-14">
        <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
          Core Research Areas
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {RESEARCH_AREAS.map((area) => {
            const Icon = ICON_MAP[area.iconName] || Cpu;
            return (
              <div
                key={area.id}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-surface-dark"
              >
                <div className="flex items-center gap-3">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal/15 text-teal">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-slate-900 dark:text-white">
                    {area.title}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {area.description}
                </p>

                {area.modalities && (
                  <div className="mt-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-teal">
                      Medical Imaging Modalities
                    </p>
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {area.modalities.map((mod) => (
                        <Tag key={mod} variant="teal">
                          {mod}
                        </Tag>
                      ))}
                    </div>
                  </div>
                )}

                <div className="mt-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Research Directions
                  </p>
                  <ul className="mt-2 grid gap-1.5 text-sm text-slate-600 dark:text-slate-300 sm:grid-cols-2">
                    {area.directions.map((dir) => (
                      <li key={dir} className="flex items-start gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-teal" />
                        <span>{dir}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Methodological Expertise */}
      <section className="mt-16">
        <SectionHeading
          eyebrow="Foundations"
          title="Research Methodological Expertise"
          description="Mathematical, statistical, and experimental foundations supporting rigorous AI evaluation."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {RESEARCH_METHODOLOGIES.map((cat) => (
            <div
              key={cat.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-surface-dark"
            >
              <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-white">
                {cat.title}
              </h3>
              <ul className="mt-4 space-y-2 text-sm text-slate-600 dark:text-slate-300">
                {cat.items.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-teal" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Future Research Directions */}
      <section className="mt-16 rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-surface-dark">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-teal">
          <Compass className="h-4 w-4" />
          <span>Future Agenda (Research Interests, Distinct from Completed Work)</span>
        </div>
        <h2 className="mt-2 font-serif text-2xl font-bold text-slate-900 dark:text-white">
          Future Research Directions
        </h2>
        <div className="mt-5 flex flex-wrap gap-2.5">
          {FUTURE_RESEARCH_DIRECTIONS.map((dir) => (
            <Tag key={dir} variant="teal" className="px-3.5 py-1.5 text-sm">
              {dir}
            </Tag>
          ))}
        </div>
      </section>

      {/* Collaboration Interests */}
      <section className="mt-16 rounded-2xl border border-teal/30 bg-teal/5 p-8">
        <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
          Research Collaboration Interests
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          I welcome academic and research collaborations in the following domains:
        </p>
        <div className="mt-4 flex flex-wrap gap-2">
          {COLLABORATION_INTERESTS.map((interest) => (
            <Tag key={interest} variant="outline">
              {interest}
            </Tag>
          ))}
        </div>
        <div className="mt-6">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-teal px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-teal-400"
          >
            <span>Inquire About Research Collaboration</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
