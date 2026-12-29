import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Cpu, HeartPulse, Network, ShieldCheck } from "lucide-react";
import { HeroSection } from "@/components/sections/HeroSection";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/ui/StatCounter";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { PublicationCard } from "@/components/publications/PublicationCard";
import { PUBLICATIONS } from "@/data/publications";
import { PROJECTS } from "@/data/projects";
import { EXPERIENCE } from "@/data/experience";
import { RESEARCH_AREAS } from "@/data/research";
import { AFFILIATED_INSTITUTIONS } from "@/data/collaborators";

const HIGHLIGHTS = [
  {
    title: "Explainable AI & Trustworthy AI",
    description:
      "Designing transparent, calibrated, and explanation-consistent deep learning systems for high-stakes decision-making.",
    icon: ShieldCheck,
  },
  {
    title: "Medical Imaging & Healthcare AI",
    description:
      "Developing interpretable diagnostic pipelines across MRI, Dermoscopy, and Ultrasound imaging modalities.",
    icon: HeartPulse,
  },
  {
    title: "Causal Reasoning & Mechanistic Interpretability",
    description:
      "Investigating internal neural representations, circuit-level mechanisms, and causal feature attribution.",
    icon: Cpu,
  },
  {
    title: "Agentic AI & Multi-Agent Systems",
    description:
      "Architecting specialized, tool-using multi-agent workflows with StateGraph orchestration and domain-constrained RAG.",
    icon: Network,
  },
];

export default function HomePage() {
  const featuredProjects = PROJECTS.filter((p) => p.featured).slice(0, 4);
  const latestPublications = PUBLICATIONS.slice(0, 3);

  return (
    <>
      <HeroSection />

      {/* Research Statistics derived strictly from verified data */}
      <section className="border-b border-slate-200/80 bg-white py-14 dark:border-slate-800/80 dark:bg-navy-950/60">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <StatCounter
              value={PUBLICATIONS.length}
              label="Research & Software Records"
              sublabel="Published, Accepted & SoftwareX"
            />
            <StatCounter
              value={PROJECTS.length}
              label="AI & Software Projects"
              sublabel="Research frameworks & web apps"
            />
            <StatCounter
              value={EXPERIENCE.length}
              label="Professional Roles"
              sublabel="Academia, R&D & engineering"
            />
            <StatCounter
              value={RESEARCH_AREAS.length}
              label="Core Research Areas"
              sublabel="XAI, Medical AI, Causal & Agentic AI"
            />
          </div>
        </div>
      </section>

      {/* Research Highlights */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Research Focus"
              title="Core Research Pillars"
              description="Bridging theoretical interpretability with practical, trustworthy AI systems for clinical and real-world applications."
            />
            <Link
              href="/research"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:underline"
            >
              <span>Explore all {RESEARCH_AREAS.length} areas</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {HIGHLIGHTS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-teal/50 dark:border-slate-800 dark:bg-surface-dark"
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-teal/15 text-teal">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-semibold text-slate-900 dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="border-y border-slate-200/80 bg-white py-20 dark:border-slate-800/80 dark:bg-navy-950/40">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Selected Work"
              title="Featured Projects & Systems"
              description="Clinical multi-agent architectures, explainable medical imaging models, and deployed AI applications."
            />
            <Link
              href="/demos"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:underline"
            >
              <span>View all {PROJECTS.length} projects</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {featuredProjects.map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* Latest Research / Publications */}
      <section className="py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Academic Output"
              title="Recent Publications"
              description="Peer-reviewed journal articles, workshop papers, and conference contributions in Explainable AI and Medical Imaging."
            />
            <Link
              href="/publications"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:underline"
            >
              <span>View all {PUBLICATIONS.length} publications</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-10 space-y-5">
            {latestPublications.map((pub) => (
              <PublicationCard key={pub.slug} publication={pub} />
            ))}
          </div>
        </div>
      </section>

      {/* Collaborating & Affiliated Institutions */}
      <section className="border-t border-slate-200/80 bg-white py-16 dark:border-slate-800/80 dark:bg-navy-950/50">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <SectionHeading
              eyebrow="Institutions"
              title="Affiliations & Collaborating Institutes"
              description="Academic and research institutions across teaching, computer vision R&D, and joint publications."
            />
            <Link
              href="/collaborators"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-teal hover:underline"
            >
              <span>View collaborators</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {AFFILIATED_INSTITUTIONS.map((inst) => (
              <div
                key={inst.name}
                className="flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-surface-dark"
              >
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl border border-slate-200 bg-white p-1 dark:border-slate-700">
                  <Image
                    src={inst.logoPath}
                    alt={`${inst.shortName} logo`}
                    fill
                    sizes="48px"
                    className="object-contain p-0.5"
                  />
                </div>
                <div className="min-w-0">
                  <p className="truncate font-serif text-sm font-semibold text-slate-900 dark:text-white">
                    {inst.shortName}
                  </p>
                  <p className="truncate text-xs text-slate-500 dark:text-slate-400">
                    {inst.role}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
