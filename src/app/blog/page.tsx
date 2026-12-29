import type { Metadata } from "next";
import { Rss } from "lucide-react";
import { getAllBlogPosts } from "@/lib/blog";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { BlogCard } from "@/components/blog/BlogCard";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Blog & Research Notes",
  description:
    "Educational research notes and technical explanations on Explainable AI, Mechanistic Interpretability, Trustworthy Medical AI, Causal Reasoning, and Multi-Agent Systems.",
  path: "/blog",
});

export default function BlogPage() {
  const posts = getAllBlogPosts();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Breadcrumb items={[{ label: "Blog & Research Notes" }]} />

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <SectionHeading
          eyebrow="Research Notes"
          title="Academic Blog & Technical Notes"
          description="Educational articles explaining core concepts in Explainable AI, Mechanistic Interpretability, Causal Reasoning, and Multi-Agent Architectures."
        />
        <a
          href="/rss.xml"
          className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 px-3.5 py-2 text-xs font-semibold text-slate-700 hover:border-teal hover:text-teal dark:border-slate-700 dark:text-slate-200"
        >
          <Rss className="h-3.5 w-3.5 text-teal" />
          <span>RSS Feed</span>
        </a>
      </div>

      <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((post) => (
          <BlogCard key={post.slug} post={post} />
        ))}
      </div>
    </div>
  );
}
