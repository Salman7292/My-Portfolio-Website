import Link from "next/link";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import type { BlogPostMeta } from "@/types";
import { Tag } from "@/components/ui/Tag";

export function BlogCard({ post }: { post: BlogPostMeta }) {
  return (
    <article className="flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-colors hover:border-teal/50 dark:border-slate-800 dark:bg-surface-dark">
      <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 dark:text-slate-400">
        <span className="inline-flex items-center gap-1">
          <Calendar className="h-3.5 w-3.5 text-teal" />
          <time dateTime={post.date}>{post.date}</time>
        </span>
        <span className="inline-flex items-center gap-1">
          <Clock className="h-3.5 w-3.5 text-teal" />
          <span>{post.readingTime}</span>
        </span>
      </div>

      <h3 className="mt-3 font-serif text-xl font-semibold leading-snug text-slate-900 dark:text-white">
        <Link href={`/blog/${post.slug}`} className="hover:text-teal">
          {post.title}
        </Link>
      </h3>

      <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
        {post.description}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {post.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>

      <Link
        href={`/blog/${post.slug}`}
        className="mt-5 inline-flex items-center gap-1.5 text-xs font-semibold text-teal hover:underline"
      >
        <span>Read Research Note</span>
        <ArrowRight className="h-3.5 w-3.5" />
      </Link>
    </article>
  );
}
