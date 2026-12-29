import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Award, Briefcase, Download, Globe, GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { SITE_CONFIG, SKILLS_DATABASE } from "@/config/site";
import { EDUCATION } from "@/data/education";
import { EXPERIENCE } from "@/data/experience";
import { CERTIFICATIONS } from "@/data/certifications";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Tag } from "@/components/ui/Tag";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "About",
  description:
    "Biography, education, professional experience, certifications, languages, and technical skills of Muhammad Salman.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "About" }]} />

      {/* Biography & Profile */}
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-4">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-surface-dark">
            <div className="relative aspect-square overflow-hidden rounded-xl bg-navy-950">
              <Image
                src={SITE_CONFIG.secondaryProfileImage}
                alt={SITE_CONFIG.name}
                fill
                sizes="(max-width: 1024px) 100vw, 350px"
                className="object-cover"
              />
            </div>

            <div className="mt-5 space-y-2.5 text-sm text-slate-600 dark:text-slate-300">
              <h1 className="font-serif text-2xl font-bold text-slate-900 dark:text-white">
                {SITE_CONFIG.name}
              </h1>
              <p className="text-xs font-semibold text-teal">{SITE_CONFIG.title}</p>

              <div className="pt-2 space-y-2 text-xs">
                <p className="flex items-center gap-2">
                  <MapPin className="h-4 w-4 shrink-0 text-teal" />
                  <span>{SITE_CONFIG.location}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Mail className="h-4 w-4 shrink-0 text-teal" />
                  <a href={`mailto:${SITE_CONFIG.email}`} className="hover:text-teal">
                    {SITE_CONFIG.email}
                  </a>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-4 w-4 shrink-0 text-teal" />
                  <span>{SITE_CONFIG.phone}</span>
                </p>
              </div>

              <div className="pt-3">
                <a
                  href={SITE_CONFIG.cv}
                  download
                  className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-teal px-4 py-2.5 text-xs font-semibold text-navy-950 transition-colors hover:bg-teal-400"
                >
                  <Download className="h-4 w-4" />
                  <span>Download CV (PDF)</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="lg:col-span-8">
          <SectionHeading
            eyebrow="Academic Profile"
            title="Professional Biography"
          />
          <div className="mt-6 space-y-4 text-base leading-relaxed text-slate-600 dark:text-slate-300">
            {SITE_CONFIG.biography.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          {/* Languages */}
          <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-surface-dark">
            <h2 className="flex items-center gap-2 font-serif text-lg font-semibold text-slate-900 dark:text-white">
              <Globe className="h-5 w-5 text-teal" />
              <span>Languages</span>
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              {SITE_CONFIG.languages.map((lang) => (
                <div
                  key={lang.name}
                  className="rounded-xl border border-slate-200 px-4 py-2 text-sm dark:border-slate-700"
                >
                  <span className="font-semibold text-slate-900 dark:text-white">
                    {lang.name}
                  </span>
                  <span className="text-slate-500 dark:text-slate-400"> — {lang.level}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Education */}
      <section className="mt-16">
        <SectionHeading eyebrow="Academic Background" title="Education" />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {EDUCATION.map((edu) => (
            <div
              key={edu.degree}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-surface-dark"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal/15 text-teal">
                  <GraduationCap className="h-5 w-5" />
                </div>
                {edu.distinction && <Tag variant="teal">{edu.distinction}</Tag>}
              </div>
              <h3 className="mt-4 font-serif text-xl font-semibold text-slate-900 dark:text-white">
                {edu.degree}
              </h3>
              <p className="mt-1 text-sm font-medium text-teal">
                {edu.institution}, {edu.location}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{edu.period}</p>
              {edu.major && (
                <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
                  Major: {edu.major}
                </p>
              )}
              {edu.details && (
                <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                  {edu.details}
                </p>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Experience Summary */}
      <section className="mt-16">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Career"
            title="Professional Experience"
            description="Teaching, computer vision research, machine learning engineering, and full-stack AI development."
          />
          <Link
            href="/experience"
            className="text-sm font-semibold text-teal hover:underline"
          >
            View full experience details →
          </Link>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {EXPERIENCE.map((exp) => (
            <div
              key={exp.id}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-surface-dark"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-teal">
                  <Briefcase className="h-3.5 w-3.5" />
                  {exp.period}
                </span>
                {exp.current && <Tag variant="teal">Current</Tag>}
              </div>
              <h3 className="mt-3 font-serif text-lg font-semibold text-slate-900 dark:text-white">
                {exp.role}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {exp.organization} · {exp.location}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Certifications */}
      <section className="mt-16">
        <SectionHeading eyebrow="Credentials" title="Certifications" />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {CERTIFICATIONS.map((cert) => (
            <div
              key={cert.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-surface-dark"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal/15 text-teal">
                  <Award className="h-5 w-5" />
                </div>
                {cert.grade && <Tag variant="teal">{cert.grade}</Tag>}
              </div>
              <h3 className="mt-4 font-serif text-lg font-semibold text-slate-900 dark:text-white">
                {cert.title}
              </h3>
              <p className="mt-1 text-sm text-slate-600 dark:text-slate-300">
                {cert.issuer}
                {cert.program ? ` · ${cert.program}` : ""}
              </p>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">{cert.date}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Technical & Research Skills Database */}
      <section className="mt-16">
        <SectionHeading
          eyebrow="Capabilities"
          title="Research & Technical Skills"
          description="Structured overview of programming, deep learning frameworks, AI architectures, medical imaging modalities, and mathematical foundations."
        />
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {SKILLS_DATABASE.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-surface-dark"
            >
              <h3 className="font-serif text-lg font-semibold text-slate-900 dark:text-white">
                {group.category}
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {group.skills.map((skill) => (
                  <Tag key={skill} variant="default">
                    {skill}
                  </Tag>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
