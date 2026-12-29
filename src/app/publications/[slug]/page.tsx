import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink } from "lucide-react";
import { PUBLICATIONS } from "@/data/publications";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Tag } from "@/components/ui/Tag";
import { BibTeXCopyButton } from "@/components/publications/BibTeXCopyButton";
import { buildMetadata, buildScholarlyArticleSchema } from "@/lib/seo";

export function generateStaticParams() {
  return PUBLICATIONS.map((pub) => ({ slug: pub.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const pub = PUBLICATIONS.find((p) => p.slug === slug);
  if (!pub) return buildMetadata({ title: "Publication Not Found" });

  return buildMetadata({
    title: pub.title,
    description: `${pub.authors.join(", ")} — ${pub.venue} (${pub.year})`,
    path: `/publications/${pub.slug}`,
    keywords: pub.topics,
  });
}

export default async function PublicationDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const pub = PUBLICATIONS.find((p) => p.slug === slug);
  if (!pub) notFound();

  const schema = buildScholarlyArticleSchema(pub);

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
      />

      <Breadcrumb
        items={[
          { label: "Publications", href: "/publications" },
          { label: pub.title },
        ]}
      />

      <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-surface-dark sm:p-8">
        <div className="flex flex-wrap items-center gap-2">
          <Tag variant="teal">{pub.status}</Tag>
          <Tag variant="outline">{pub.venueType}</Tag>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {pub.year}
          </span>
        </div>

        <h1 className="mt-4 font-serif text-2xl font-bold leading-snug text-slate-900 dark:text-white sm:text-3xl">
          {pub.title}
        </h1>

        <p className="mt-4 text-sm text-slate-700 dark:text-slate-200">
          <strong>Authors: </strong>
          {pub.authors.map((author, idx) => (
            <span key={`${author}-${idx}`}>
              <span
                className={
                  author.toLowerCase().includes("salman")
                    ? "font-semibold text-teal"
                    : undefined
                }
              >
                {author}
              </span>
              {idx < pub.authors.length - 1 ? ", " : ""}
            </span>
          ))}
        </p>

        <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
          <strong>Venue: </strong>
          {pub.venue}
          {pub.volume ? `, Volume ${pub.volume}` : ""}
          {pub.articleNumber ? `, Article ${pub.articleNumber}` : ""}
          {pub.pages ? `, pp. ${pub.pages}` : ""}
          {pub.publisher ? ` (${pub.publisher})` : ""}
        </p>

        {pub.note && (
          <p className="mt-3 rounded-xl border border-amber-500/30 bg-amber-500/10 p-3 text-xs text-amber-700 dark:text-amber-300">
            {pub.note}
          </p>
        )}

        <div className="mt-5 flex flex-wrap gap-2">
          {pub.topics.map((topic) => (
            <Tag key={topic}>{topic}</Tag>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <BibTeXCopyButton bibtex={pub.bibtex} />
          {pub.doi && (
            <a
              href={pub.doi}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-xl bg-teal px-4 py-2 text-xs font-semibold text-navy-950 hover:bg-teal-400"
            >
              <span>View DOI</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          )}
        </div>

        <div className="mt-8">
          <h2 className="text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            BibTeX Citation
          </h2>
          <pre className="mt-2 overflow-x-auto rounded-xl border border-slate-200 bg-slate-50 p-4 text-xs text-slate-800 dark:border-slate-700 dark:bg-navy-950 dark:text-slate-200">
            <code>{pub.bibtex}</code>
          </pre>
        </div>
      </article>

      <Link
        href="/publications"
        className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-teal hover:underline"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Back to all publications</span>
      </Link>
    </div>
  );
}
