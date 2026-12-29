import type { Metadata } from "next";
import { PROJECTS } from "@/data/projects";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { ProjectsClient } from "@/components/projects/ProjectsClient";
import { buildMetadata, buildSoftwareSourceCodeSchema } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Projects & Demos",
  description:
    "Unified database of Muhammad Salman's AI research frameworks, medical imaging systems, multi-agent architectures, and deployed Streamlit web applications.",
  path: "/demos",
});

export default function DemosPage() {
  const softwareSchemas = PROJECTS.filter((p) => p.githubUrl).map(
    buildSoftwareSourceCodeSchema
  );

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareSchemas) }}
      />

      <Breadcrumb items={[{ label: "Projects & Demos" }]} />

      <SectionHeading
        eyebrow="Portfolio & Implementations"
        title="Projects & Interactive Demos"
        description="Unified collection preserving all original portfolio web applications alongside newly added clinical AI, computer vision, and multi-agent systems."
      />

      <div className="mt-10">
        <ProjectsClient projects={PROJECTS} />
      </div>
    </div>
  );
}
