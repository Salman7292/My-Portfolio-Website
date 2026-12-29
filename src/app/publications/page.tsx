import type { Metadata } from "next";
import { PUBLICATIONS } from "@/data/publications";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { PublicationsClient } from "@/components/publications/PublicationsClient";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Publications",
  description:
    "Academic publications by Muhammad Salman across Explainable AI, Mechanistic Interpretability, Medical Imaging, and Multi-Agent Clinical AI.",
  path: "/publications",
});

export default function PublicationsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Publications" }]} />

      <SectionHeading
        eyebrow="Academic Record"
        title="Publications"
        description="Structured academic publication database separating Published Research Papers, Accepted Research Papers, and Software Publications."
      />

      <div className="mt-10">
        <PublicationsClient publications={PUBLICATIONS} />
      </div>
    </div>
  );
}
