import Link from "next/link";
import { ExternalLink, FileText } from "lucide-react";
import type { Publication } from "@/types";
import { Tag } from "@/components/ui/Tag";
import { BibTeXCopyButton } from "./BibTeXCopyButton";

function isSalmanAuthor(author: string): boolean {
  return author.toLowerCase().includes("salman");
}

export function PublicationCard({ publication }: { publication: Publication }) {
  const statusBadgeVariant =
    publication.status === "Published"
      ? "teal"
      : publication.status === "Accepted"
        ? "outline"
        : "default";

  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-teal/50 dark:border-slate-800 dark:bg-surface-dark">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          <Tag variant={statusBadgeVariant}>{publication.status}</Tag>
          <Tag variant="outline">{publication.venueType}</Tag>
          <span className="text-xs font-semibold text-slate-500 dark:text-slate-400">
            {publication.year}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <BibTeXCopyButton bibtex={publication.bibtex} />
          <Link
            href={`/publications/${publication.slug}`}
            className="inline-flex items-center gap-1 rounded-xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:border-teal hover:text-teal dark:border-slate-700 dark:text-slate-200 dark:hover:border-teal dark:hover:text-teal"
          >
            <FileText className="h-3.5 w-3.5" />
            <span>Details</span>
          </Link>
        </div>
      </div>

      <h3 className="mt-4 font-serif text-lg font-semibold leading-snug text-slate-900 dark:text-white sm:text-xl">
        <Link
          href={`/publications/${publication.slug}`}
          className="hover:text-teal"
        >
          {publication.title}
        </Link>
      </h3>

      <p className="mt-2 text-sm text-slate-600 dark:text-slate-300">
        {publication.authors.map((author, idx) => (
          <span key={`${author}-${idx}`}>
            <span
              className={
                isSalmanAuthor(author)
                  ? "font-semibold text-teal underline decoration-teal/40 underline-offset-2"
                  : undefined
              }
            >
              {author}
            </span>
            {idx < publication.authors.length - 1 ? ", " : ""}
          </span>
        ))}
      </p>

      <p className="mt-1.5 text-sm italic text-slate-600 dark:text-slate-400">
        {publication.venue}
        {publication.volume ? `, Vol. ${publication.volume}` : ""}
        {publication.articleNumber ? `, Article ${publication.articleNumber}` : ""}
        {publication.pages ? `, pp. ${publication.pages}` : ""}
        {publication.publisher ? ` · ${publication.publisher}` : ""}
      </p>

      {publication.note && (
        <p className="mt-2 text-xs text-amber-600 dark:text-amber-400">
          Note: {publication.note}
        </p>
      )}

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-1.5">
          {publication.topics.map((topic) => (
            <Tag key={topic}>{topic}</Tag>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3 text-xs font-medium">
          {publication.doi && (
            <a
              href={publication.doi}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-teal hover:underline"
            >
              <span>DOI</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
          {publication.url && publication.url !== publication.doi && (
            <a
              href={publication.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-teal hover:underline"
            >
              <span>Publisher</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
          {publication.googleScholarUrl && (
            <a
              href={publication.googleScholarUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-teal hover:underline"
            >
              <span>Google Scholar</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
