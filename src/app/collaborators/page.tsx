import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Building2, Mail } from "lucide-react";
import { AFFILIATED_INSTITUTIONS, COLLABORATORS } from "@/data/collaborators";
import { COLLABORATION_INTERESTS } from "@/data/research";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Collaborations",
  description:
    "Academic collaboration interests, research references, and collaborating institutions of Muhammad Salman.",
  path: "/collaborators",
});

export default function CollaboratorsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Collaborations" }]} />

      <SectionHeading
        eyebrow="Academic Network"
        title="Research Collaborations & Institutions"
        description="Verified academic references, co-authors, collaborating institutions, and open research interests across Explainable AI, Medical Imaging, and Agentic Systems."
      />

      {/* Collaborating & Affiliated Institutions */}
      <section className="mt-10">
        <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
          Collaborating & Affiliated Institutions
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {AFFILIATED_INSTITUTIONS.map((inst) => (
            <div
              key={inst.name}
              className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-dark"
            >
              <div className="flex items-center gap-3">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700">
                  <Image
                    src={inst.logoPath}
                    alt={`${inst.shortName} logo`}
                    fill
                    sizes="48px"
                    className="object-contain p-0.5"
                  />
                </div>
                <div>
                  <h3 className="font-serif text-sm font-semibold text-slate-900 dark:text-white">
                    {inst.shortName}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {inst.location}
                  </p>
                </div>
              </div>
              <p className="mt-3 text-xs font-medium text-slate-700 dark:text-slate-200">
                {inst.name}
              </p>
              <p className="mt-1 font-mono text-[11px] text-teal">{inst.role}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
          Academic References & Research Collaborators
        </h2>
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {COLLABORATORS.map((person) => (
            <article
              key={person.email}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-surface-dark"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700">
                    <Image
                      src={person.logoPath}
                      alt={`${person.institutionShort} logo`}
                      fill
                      sizes="48px"
                      className="object-contain p-0.5"
                    />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-teal">
                      {person.institutionShort}
                    </p>
                    <p className="text-[11px] text-slate-500 dark:text-slate-400">
                      {person.relationship}
                    </p>
                  </div>
                </div>
              </div>

              <h3 className="mt-4 font-serif text-xl font-semibold text-slate-900 dark:text-white">
                {person.name}
              </h3>
              <p className="mt-1 text-sm font-medium text-slate-700 dark:text-slate-200">
                {person.designation}
              </p>

              <p className="mt-2 flex items-start gap-2 text-sm text-slate-600 dark:text-slate-300">
                <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-teal" />
                <span>{person.affiliation}</span>
              </p>

              <p className="mt-2 flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
                <Mail className="h-4 w-4 shrink-0 text-teal" />
                <a href={`mailto:${person.email}`} className="hover:text-teal hover:underline">
                  {person.email}
                </a>
              </p>

              <div className="mt-4 flex flex-wrap gap-1.5">
                {person.researchAlignment.map((topic) => (
                  <Tag key={topic}>{topic}</Tag>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-2xl border border-slate-200 bg-white p-8 dark:border-slate-800 dark:bg-surface-dark">
        <h2 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
          Open Research Collaboration Interests
        </h2>
        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          Open to international research collaborations, joint publications, PhD/graduate
          research opportunities, and applied AI engineering partnerships in:
        </p>

        <div className="mt-5 flex flex-wrap gap-2">
          {COLLABORATION_INTERESTS.map((interest) => (
            <Tag key={interest} variant="outline" className="px-3 py-1">
              {interest}
            </Tag>
          ))}
        </div>

        <div className="mt-6">
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 rounded-xl bg-teal px-5 py-2.5 text-sm font-semibold text-navy-950 transition-colors hover:bg-teal-400"
          >
            <span>Propose a Collaboration</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
